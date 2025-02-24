import { EntityQuery } from '@/api/entities/entity.query';
import { EntityService } from '@/api/entities/entity.service';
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
import { PropertyOwnerValidator } from '@/api/property-owners/property-owner.validator';
import { AuthUser } from '@/shared/auth/models';
import { PrismaService } from '@/shared/modules';
import { getCreatorUuid } from '@/shared/utils';
import { Injectable } from '@nestjs/common';
import { EntityType, InviteStatus, Prisma } from '@prisma/client';

@Injectable()
export class PropertyOwnerService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly entityService: EntityService,
    private readonly propertyMediaService: PropertyMediaService,
    private readonly propertyOwnerValidator: PropertyOwnerValidator,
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
    { select }: PropertyOwnerSelect,
    user: AuthUser,
  ): Promise<PropertyOwner> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.propertyOwnerValidator.ensureIsCreatable(prisma, data, user);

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
    { select }: PropertyOwnerSelect,
    user: AuthUser,
  ): Promise<PropertyOwner> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.propertyOwnerValidator.ensureIsUpdatable(prisma, where, user);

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
      await this.propertyOwnerValidator.ensureIsUpdatable(prisma, where, user);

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
          media: {
            create: uploadedMediaUrls.map((url) => ({
              url,
            })),
          },
          details: {},
        },
      },
    };

    if (data.property.details) {
      createData.properties.create = {
        ...(createData.properties.create as Prisma.PropertyCreateInput),
        details: {
          create: {
            ...property.details,
            address: {
              create: property.details.address,
            },
          },
        },
      };
    }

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
