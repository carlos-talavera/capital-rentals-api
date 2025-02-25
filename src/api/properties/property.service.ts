import {
  PropertiesArgs,
  PropertyArgs,
  PropertyCreateInput,
  PropertyUpdateInput,
  PropertyWhereUniqueInput,
} from '@/api/properties/dto';
import { Property, PropertySelect } from '@/api/properties/models';
import { PropertyQuery } from '@/api/properties/property.query';
import { PropertyValidator } from '@/api/properties/property.validator';
import { PropertyMediaService } from '@/api/property-media/property-media.service';
import { TransactionQuery } from '@/api/transactions/transaction.query';
import { AuthUser } from '@/shared/auth/models';
import { PrismaService } from '@/shared/modules';
import { deepMerge, getCreatorUuid } from '@/shared/utils';
import { Injectable } from '@nestjs/common';
import { InviteStatus, Prisma } from '@prisma/client';
import * as GraphQLUpload from 'graphql-upload/GraphQLUpload.js';
import { isEmpty } from 'lodash';

@Injectable()
export class PropertyService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly propertyMediaService: PropertyMediaService,
    private readonly propertyValidator: PropertyValidator,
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
      await this.propertyValidator.ensureIsCreatable(prisma, data, user);

      const createData = await this.prepareCreatePayload(data, user);

      const response = await prisma.property.create({
        data: createData,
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
      await this.propertyValidator.ensureIsUpdatable(prisma, where, user, data);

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
      await this.propertyValidator.ensureIsUpdatable(prisma, where, user);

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
      details: {
        create: {
          address: {
            create: {},
          },
        },
      },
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
