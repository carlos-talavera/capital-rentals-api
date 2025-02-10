import { EntityQuery } from '@/api/entities/entity.query';
import { EntityService } from '@/api/entities/entity.service';
import { Entity, EntitySelect } from '@/api/entities/models';
import { PropertyQuery } from '@/api/properties/property.query';
import { PropertyMediaService } from '@/api/property-media/property-media.service';
import {
  PropertyOwnerArgs,
  PropertyOwnerCreateInput,
  PropertyOwnersArgs,
  PropertyOwnerUpdateInput,
  PropertyOwnerWhereUniqueInput,
} from '@/api/property-owners/dto';
import {
  PropertyOwner,
  PropertyOwnerSelect,
} from '@/api/property-owners/models';
import { AuthUser } from '@/shared/auth/models';
import { Errors } from '@/shared/constants';
import { PrismaService } from '@/shared/modules';
import { PrismaTransactionClient } from '@/shared/types';
import {
  checkRecordExistence,
  getCreatorUuid,
  validatePropertyDetailsUpdate,
} from '@/shared/utils';
import { Injectable, NotFoundException } from '@nestjs/common';
import { EntityType, InviteStatus, Prisma } from '@prisma/client';
import { GraphQLError } from 'graphql';

@Injectable()
export class PropertyOwnerService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly entityService: EntityService,
    private readonly propertyMediaService: PropertyMediaService,
  ) {}

  public async findOne(
    { where }: PropertyOwnerArgs,
    { select }: PropertyOwnerSelect,
    user: AuthUser,
  ): Promise<PropertyOwner> {
    const query = new EntityQuery(select, where, user);
    query.filterByPropertyOwnerType();

    return this.prismaService.entity.findFirst(query.build());
  }

  public async findAll(
    { where, ...args }: PropertyOwnersArgs,
    { select }: PropertyOwnerSelect,
    user: AuthUser,
  ): Promise<PropertyOwner[]> {
    const query = new EntityQuery(select, where, user, args);
    query.filterByPropertyOwnerType();

    return this.prismaService.entity.findMany(query.build());
  }

  public async create(
    data: PropertyOwnerCreateInput,
    { select }: EntitySelect,
    user: AuthUser,
  ): Promise<Entity> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensurePropertyOwnerIsCreatable(prisma, data, user);

      const createData = await this.prepareCreatePayload(data, user);

      const response = await prisma.entity.create({
        data: createData,
        select,
      });

      return response;
    });
  }

  public async update(
    data: PropertyOwnerUpdateInput,
    where: PropertyOwnerWhereUniqueInput,
    { select }: EntitySelect,
    user: AuthUser,
  ): Promise<Entity> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensurePropertyOwnerIsUpdatable(prisma, where, user);

      const updateData = await this.prepareUpdatePayload(data);

      const response = await prisma.entity.update({
        where,
        data: updateData,
        select,
      });

      return response;
    });
  }

  public async delete(
    where: PropertyOwnerWhereUniqueInput,
    { select }: PropertyOwnerSelect,
    user: AuthUser,
  ): Promise<PropertyOwner> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensurePropertyOwnerIsUpdatable(prisma, where, user);

      const deletedAt = new Date();

      const propertyQuery = new PropertyQuery(
        ['uuid'],
        { owner: { uuid: where.uuid } },
        user,
      );

      const properties = await prisma.property.findMany(propertyQuery.build());

      // TODO: check how to avoid duplicating code here without causing a circular dependency
      for (const property of properties) {
        await prisma.property.update({
          where: { uuid: property.uuid },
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
            transactions: {
              updateMany: {
                where: {},
                data: {
                  deletedAt,
                },
              },
            },
          },
          select: { uuid: true },
        });
      }

      // TODO: check if offers should be deleted as well
      const response = await prisma.entity.update({
        where,
        data: {
          deletedAt,
          address: {
            update: {
              data: {
                deletedAt,
              },
            },
          },
          connections: {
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

  private async ensurePropertyOwnerIsCreatable(
    prisma: PrismaTransactionClient,
    data: PropertyOwnerCreateInput,
    user: AuthUser,
  ): Promise<void> {
    validatePropertyDetailsUpdate(data.property.details, data.property.uses);

    const query = new EntityQuery(['uuid'], {}, user, {
      bypassDefaultFilters: true,
    });

    query.filterByUniqueForCreation(data);

    const entity = await prisma.entity.findFirst(query.build());

    if (entity) {
      throw new GraphQLError(Errors.EMAIL_PHONE_ALREADY_EXISTS.message, {
        extensions: {
          code: Errors.EMAIL_PHONE_ALREADY_EXISTS.code,
        },
      });
    }
  }

  public async ensurePropertyOwnerIsUpdatable(
    prisma: PrismaTransactionClient,
    where: PropertyOwnerWhereUniqueInput,
    user: AuthUser,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'entity', where.uuid);

    const query = new EntityQuery(
      ['uuid'],
      {
        uuid: where.uuid,
      },
      user,
    );
    query.filterByPropertyOwnerType();

    const owner = await prisma.entity.findFirst(query.build());

    if (!owner) {
      throw new NotFoundException('Owner not found');
    }
  }

  private async prepareCreatePayload(
    data: PropertyOwnerCreateInput,
    user: AuthUser,
  ): Promise<Prisma.EntityCreateInput> {
    const { property, avatar, ...ownerData } = data;

    // TODO: use property created ID to generate the key prefix
    const uploadedMediaUrls = await this.propertyMediaService.upload(
      property.media,
      0,
    );

    // TODO: use property updated ID to generate the key prefix
    const uploadedCadastralPlanUrl =
      await this.propertyMediaService.uploadCadastralPlan(
        property.cadastralPlan,
        0,
      );

    // TODO: use property owner created ID to generate the key prefix
    const uploadedAvatarUrl = await this.entityService.uploadAvatar(avatar, 0);

    const creatorUuid = getCreatorUuid(user);

    const createData: Prisma.EntityCreateInput = {
      ...ownerData,
      type: EntityType.OWNER,
      address: {
        create: ownerData.address,
      },
      createdBy: {
        connect: {
          uuid: creatorUuid,
        },
      },
      properties: {
        create: {
          ...property,
          cadastralPlan: uploadedCadastralPlanUrl
            ? uploadedCadastralPlanUrl
            : undefined,
          accesses: {
            create: {
              status: InviteStatus.ACCEPTED,
              agent: {
                connect: {
                  uuid: creatorUuid,
                },
              },
            },
          },
          folios: {
            create: property.folios?.map((folio) => ({
              folio,
            })),
          },
          media: {
            create: uploadedMediaUrls.map((url) => ({
              url,
            })),
          },
          details: {
            create: {
              ...property.details,
              address: {
                create: property.details.address,
              },
              residentialDetails: property.details.residentialDetails
                ? {
                    create: property.details.residentialDetails,
                  }
                : {},
            },
          },
        },
      },
    };

    if (uploadedAvatarUrl) {
      createData.avatar = uploadedAvatarUrl;
    }

    return createData;
  }

  private async prepareUpdatePayload(
    data: PropertyOwnerUpdateInput,
  ): Promise<Prisma.EntityUpdateInput> {
    const { avatar, ...ownerData } = data;

    const updateData: Prisma.EntityUpdateInput = {
      ...ownerData,
      address: {
        update: data.address,
      },
    };

    // TODO: use property owner updated ID to generate the key prefix
    const uploadedAvatarUrl = await this.entityService.uploadAvatar(avatar, 0);

    if (uploadedAvatarUrl) {
      updateData.avatar = uploadedAvatarUrl;
    }

    return updateData;
  }
}
