import { EntityQuery } from '@/api/entities/entity.query';
import { EntityService } from '@/api/entities/entity.service';
import { Entity, EntitySelect } from '@/api/entities/models';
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
import { PROPERTY_MEDIA_KEY_PREFIX } from '@/shared/constants';
import { FileService, PrismaService } from '@/shared/modules';
import { PrismaTransactionClient } from '@/shared/types';
import { checkRecordExistence } from '@/shared/utils';
import { Injectable, NotFoundException } from '@nestjs/common';
import { EntityType, InviteStatus, Prisma } from '@prisma/client';

@Injectable()
export class PropertyOwnerService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly fileService: FileService,
    private readonly entityService: EntityService,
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
    const { property, avatar, agency, ...ownerData } = data;

    // TODO: use property created ID to generate the key prefix
    const uploadedMediaUrls = await this.fileService.uploadMany(
      property.media,
      `${PROPERTY_MEDIA_KEY_PREFIX}/0`,
    );

    // TODO: use property owner created ID to generate the key prefix
    const uploadedAvatarUrl = await this.entityService.uploadAvatar(avatar, 0);

    const creatorUuid = agency ? data.agency.connect.uuid : user.entity.uuid;

    const createData: Prisma.EntityCreateInput = {
      ...ownerData,
      type: EntityType.OWNER,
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
          details: {
            create: {
              ...property.details,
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
    const updateData: Prisma.EntityUpdateInput = data;

    // TODO: use property owner updated ID to generate the key prefix
    const uploadedAvatarUrl = await this.entityService.uploadAvatar(
      data.avatar,
      0,
    );

    if (uploadedAvatarUrl) {
      updateData.avatar = uploadedAvatarUrl;
    }

    return updateData;
  }
}
