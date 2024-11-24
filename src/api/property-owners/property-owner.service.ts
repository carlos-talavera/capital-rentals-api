import { ForbiddenException, Injectable } from '@nestjs/common';
import { EntityType, InviteStatus, PrismaClient } from '@prisma/client';
import { EntityWhereUniqueInput } from 'src/api/entities/dto';
import { Entity, EntitySelect } from 'src/api/entities/models';
import { AuthUser } from 'src/shared/auth/models';
import { FileService, PrismaService } from 'src/shared/modules';
import { PropertyOwnerCreateInput, PropertyOwnerUpdateInput } from './dto';

@Injectable()
export class PropertyOwnerService {
  constructor(
    private prismaService: PrismaService,
    private fileService: FileService,
  ) {}

  async create(
    data: PropertyOwnerCreateInput,
    { select }: EntitySelect,
    user: AuthUser,
  ): Promise<Entity> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensurePropertyOwnerIsCreatable(data);

      const { property, ...ownerData } = data;

      const uploadedMediaUrls = await this.fileService.uploadMany(
        property.media,
      );

      const response = await prisma.entity.create({
        data: {
          ...ownerData,
          type: EntityType.OWNER,
          connections: {
            create: {
              status: InviteStatus.ACCEPTED,
              entityOf: {
                connect: {
                  uuid: user.entity.uuid,
                },
              },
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
                      uuid: user.entity.uuid,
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
        },
        select,
      });

      return response;
    });
  }

  // TODO: add validation to check if the user is allowed to update the property owner
  async update(
    data: PropertyOwnerUpdateInput,
    where: EntityWhereUniqueInput,
    { select }: EntitySelect,
  ): Promise<Entity> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensurePropertyOwnerIsUpdatable(prisma, where.uuid);

      const response = await prisma.entity.update({
        where,
        data,
        select,
      });

      return response;
    });
  }

  private async ensurePropertyOwnerIsCreatable(
    data: PropertyOwnerCreateInput,
  ): Promise<void> {
    await this.prismaService.checkRecordExistence(
      'city',
      data.property.city.connect.uuid,
    );
  }

  private async ensurePropertyOwnerIsUpdatable(
    prisma: Partial<PrismaClient>,
    ownerUuid: string,
  ): Promise<void> {
    await this.prismaService.checkRecordExistence('entity', ownerUuid);

    const owner = await prisma.entity.findUnique({
      where: {
        uuid: ownerUuid,
      },
      select: { type: true },
    });

    if (owner.type !== EntityType.OWNER) {
      throw new ForbiddenException(
        'The specified entity is not a property owner. Please verify the entity type and try again.',
      );
    }
  }
}
