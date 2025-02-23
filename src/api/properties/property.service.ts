import {
  PropertiesArgs,
  PropertyArgs,
  PropertyCompleteDataInput,
  PropertyCreateInput,
  PropertyUpdateInput,
  PropertyWhereUniqueInput,
} from '@/api/properties/dto';
import { Property, PropertySelect } from '@/api/properties/models';
import { PropertyQuery } from '@/api/properties/property.query';
import { PropertyAccessService } from '@/api/property-accesses/property-access.service';
import { PropertyMediaService } from '@/api/property-media/property-media.service';
import { PropertyOwnerService } from '@/api/property-owners/property-owner.service';
import { TransactionQuery } from '@/api/transactions/transaction.query';
import { AuthUser } from '@/shared/auth/models';
import { PrismaService } from '@/shared/modules';
import { PrismaTransactionClient } from '@/shared/types';
import {
  checkRecordExistence,
  deepMerge,
  getCreatorUuid,
  validatePropertyDetailsUpdate,
} from '@/shared/utils';
import { Injectable } from '@nestjs/common';
import {
  InviteStatus,
  ParticipantAccessLevel,
  ParticipantStatus,
  Prisma,
  TransactionType,
} from '@prisma/client';
import * as GraphQLUpload from 'graphql-upload/GraphQLUpload.js';
import { isEmpty } from 'lodash';

@Injectable()
export class PropertyService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly propertyMediaService: PropertyMediaService,
    private readonly propertyOwnerService: PropertyOwnerService,
    private readonly propertyAccessService: PropertyAccessService,
  ) {}

  public async findOne(
    { where }: PropertyArgs,
    { select }: PropertySelect,
    user: AuthUser,
  ): Promise<Property> {
    const query = new PropertyQuery(select, where, user);

    return this.prismaService.property.findFirst(query.build());
  }

  public async findAll(
    { where, ...args }: PropertiesArgs,
    { select }: PropertySelect,
    user: AuthUser,
  ): Promise<Property[]> {
    const query = new PropertyQuery(select, where, user, args);

    return this.prismaService.property.findMany(query.build());
  }

  public async create(
    data: PropertyCreateInput,
    { select }: PropertySelect,
    user: AuthUser,
  ): Promise<Property> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensurePropertyIsCreatable(prisma, data, user);

      const createData = await this.prepareCreatePayload(data, user);

      const response = await prisma.property.create({
        data: createData,
        select,
      });

      return response;
    });
  }

  public async completeData(
    data: PropertyCompleteDataInput,
    where: PropertyWhereUniqueInput,
    { select }: PropertySelect,
    user: AuthUser,
  ): Promise<Property> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensurePropertyIsUpdatable(prisma, where, user);

      const completeData = await this.prepareCompleteDataPayload(
        prisma,
        data,
        where,
        user,
      );

      await prisma.transaction.create({
        data: {
          type: TransactionType.SALE,
          feePercentage: 0,
          expireAt: new Date(),
          property: {
            connect: {
              uuid: where.uuid,
            },
          },
          participants: {
            create: {
              entity: {
                connect: {
                  uuid: user.entity.uuid,
                },
              },
              accessLevel: ParticipantAccessLevel.FULL,
              feePercentage: 100,
              status: ParticipantStatus.ACCEPTED,
            },
          },
        },
      });

      const response = await prisma.property.update({
        where,
        data: completeData,
        select,
      });

      return response;
    });
  }

  public async update(
    data: PropertyUpdateInput,
    where: PropertyWhereUniqueInput,
    { select }: PropertySelect,
    user: AuthUser,
  ): Promise<Property> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensurePropertyIsUpdatable(prisma, where, user, data);

      const updateData = await this.prepareUpdatePayload(data);

      const response = await prisma.property.update({
        where,
        data: updateData,
        select,
      });

      return response;
    });
  }

  public async delete(
    where: PropertyWhereUniqueInput,
    { select }: PropertySelect,
    user: AuthUser,
  ): Promise<Property> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensurePropertyIsUpdatable(prisma, where, user);

      const deletedAt = new Date();

      const transactionQuery = new TransactionQuery(
        ['uuid'],
        { property: { uuid: where.uuid } },
        user,
      );

      const transactions = await prisma.transaction.findMany(
        transactionQuery.build(),
      );

      for (const transaction of transactions) {
        await prisma.transaction.update({
          where: {
            uuid: transaction.uuid,
          },
          data: {
            offers: {
              updateMany: {
                where: {},
                data: {
                  deletedAt,
                },
              },
            },
            participants: {
              updateMany: {
                where: {},
                data: {
                  deletedAt,
                },
              },
            },
            deletedAt,
          },
        });
      }

      const response = await prisma.property.update({
        where,
        data: {
          deletedAt,
          media: {
            updateMany: {
              where: {},
              data: {
                deletedAt,
              },
            },
          },
          accesses: {
            updateMany: {
              where: {},
              data: {
                deletedAt,
              },
            },
          },
          details: {
            update: {
              data: {
                deletedAt,
                residentialDetails: {
                  update: {
                    data: {
                      deletedAt,
                    },
                  },
                },
              },
            },
          },
          folios: {
            updateMany: {
              where: {},
              data: {
                deletedAt,
              },
            },
          },
        },
        select,
      });

      return response;
    });
  }

  private async ensurePropertyIsCreatable(
    prisma: PrismaTransactionClient,
    data: PropertyCreateInput,
    user: AuthUser,
  ): Promise<void> {
    if (!isEmpty(data.details) && !isEmpty(data.details.address)) {
      await checkRecordExistence(
        prisma,
        'city',
        data.details.address.city.connect.uuid,
      );
    }

    await this.propertyOwnerService.ensurePropertyOwnerIsUpdatable(
      prisma,
      data.owner.connect,
      user,
    );

    // TODO: remove this when role guards are implemented
    // if (owner.type === EntityType.LEAD) {
    //   throw new ForbiddenException('Leads cannot have properties.');
    // }
  }

  private async ensurePropertyIsUpdatable(
    prisma: PrismaTransactionClient,
    where: PropertyWhereUniqueInput,
    user: AuthUser,
    data?: PropertyUpdateInput,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'property', where.uuid);

    await this.propertyAccessService.authorizePropertyAccess(
      prisma,
      where,
      user,
    );

    if (!data) return;

    const query = new PropertyQuery(
      ['uses'],
      {
        uuid: where.uuid,
      },
      user,
    );

    const property = await prisma.property.findFirst(query.build());

    validatePropertyDetailsUpdate(data.details, property.uses);
  }

  private async prepareMediaForUpdatePayload(
    cadastralPlan: GraphQLUpload,
    mediaToAdd: GraphQLUpload[],
    mediaToRemove: string[],
  ): Promise<Prisma.PropertyUpdateInput> {
    const updateData: Prisma.PropertyUpdateInput = {};

    // TODO: use property updated ID to generate the key prefix
    const uploadedMediaUrls = await this.propertyMediaService.upload(
      mediaToAdd,
      0,
    );

    // TODO: use property updated ID to generate the key prefix
    const uploadedCadastralPlanUrl =
      await this.propertyMediaService.uploadCadastralPlan(cadastralPlan, 0);

    if (uploadedCadastralPlanUrl) {
      updateData.cadastralPlan = uploadedCadastralPlanUrl;
    }

    if (!isEmpty(uploadedMediaUrls)) {
      updateData.media.create = uploadedMediaUrls.map((url) => ({
        url,
      }));
    }

    if (!isEmpty(mediaToRemove)) {
      updateData.media.updateMany = {
        where: {
          uuid: {
            in: mediaToRemove,
          },
        },
        data: {
          deletedAt: new Date(),
        },
      };
    }

    return updateData;
  }

  private async prepareDetailsForCompleteDataPayload(
    prisma: PrismaTransactionClient,
    data: PropertyCompleteDataInput,
    where: PropertyWhereUniqueInput,
    user: AuthUser,
  ): Promise<Prisma.PropertyUpdateInput['details']> {
    const existingPropertyQuery = new PropertyQuery([], where, user);

    existingPropertyQuery.selectDetailsAddress(['uuid']);

    const existingProperty = (await prisma.property.findFirst(
      existingPropertyQuery.build(),
    )) as Property;

    const isDetailCreate = isEmpty(existingProperty.details);

    const residentialDetails: Prisma.PropertyUpdateInput['details']['update']['residentialDetails'] =
      data.details.residentialDetails
        ? {
            create: data.details.residentialDetails,
          }
        : undefined;

    const details: Prisma.PropertyUpdateInput['details'] = !isDetailCreate
      ? {
          update: {
            data: {
              ...data.details,
              address: {
                update: data.details.address,
              },
              residentialDetails,
            },
          },
        }
      : {
          create: {
            ...data.details,
            address: {
              create: data.details.address,
            },
            residentialDetails,
          },
        };

    return details;
  }

  private async prepareCreatePayload(
    data: PropertyCreateInput,
    user: AuthUser,
  ): Promise<Prisma.PropertyCreateInput> {
    const { media, ...propertyData } = data;

    // TODO: use property created ID to generate the key prefix
    const uploadedMediaUrls = await this.propertyMediaService.upload(media, 0);

    const createData: Prisma.PropertyCreateInput = {
      ...propertyData,
      accesses: {
        create: {
          status: InviteStatus.ACCEPTED,
          agent: {
            connect: {
              uuid: getCreatorUuid(user),
            },
          },
        },
      },
      media: {
        create: uploadedMediaUrls.map((url) => ({
          url,
        })),
      },
      details: {},
    };

    if (data.details) {
      createData.details = {
        create: {
          ...data.details,
          address: {
            create: data.details.address,
          },
        },
      };
    }

    return createData;
  }

  private async prepareCompleteDataPayload(
    prisma: PrismaTransactionClient,
    data: PropertyCompleteDataInput,
    where: PropertyWhereUniqueInput,
    user: AuthUser,
  ): Promise<Prisma.PropertyUpdateInput> {
    const {
      mediaToAdd,
      mediaToRemove,
      folios,
      cadastralPlan,
      ...propertyData
    } = data;

    const details = await this.prepareDetailsForCompleteDataPayload(
      prisma,
      data,
      where,
      user,
    );

    const completeData: Prisma.PropertyUpdateInput = {
      ...propertyData,
      media: {},
      details,
    };

    if (!isEmpty(folios)) {
      completeData.folios = {
        create: data.folios.map((folio) => ({
          folio,
        })),
      };
    }

    const mediaData = await this.prepareMediaForUpdatePayload(
      cadastralPlan,
      mediaToAdd,
      mediaToRemove,
    );

    return deepMerge(completeData, mediaData);
  }

  private async prepareUpdatePayload(
    data: PropertyUpdateInput,
  ): Promise<Prisma.PropertyUpdateInput> {
    const {
      mediaToAdd,
      mediaToRemove,
      foliosToAdd,
      foliosToRemove,
      cadastralPlan,
      ...propertyData
    } = data;

    const updateData: Prisma.PropertyUpdateInput = {
      ...propertyData,
      media: {},
      details: {
        update: {
          data: {
            ...data.details,
            address: {
              update: data.details.address,
            },
            residentialDetails: {},
          },
        },
      },
    };

    if (data.details.residentialDetails) {
      updateData.details.update.data.residentialDetails = {
        update: data.details.residentialDetails,
      };
    }

    if (foliosToAdd && foliosToAdd.length > 0) {
      updateData.folios = {
        create: data.foliosToAdd.map((folio) => ({
          folio,
        })),
      };
    }

    if (foliosToRemove && foliosToRemove.length > 0) {
      updateData.folios = {
        updateMany: {
          where: {
            uuid: {
              in: data.foliosToRemove,
            },
          },
          data: {
            deletedAt: new Date(),
          },
        },
      };
    }

    const mediaData = await this.prepareMediaForUpdatePayload(
      cadastralPlan,
      mediaToAdd,
      mediaToRemove,
    );

    return deepMerge(updateData, mediaData);
  }
}
