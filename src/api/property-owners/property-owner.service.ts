import {
  ForbiddenException,
  GoneException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { EntityType, InviteStatus } from '@prisma/client';
import { EntityWhereUniqueInput } from 'src/api/entities/dto';
import { Entity, EntitySelect } from 'src/api/entities/models';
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
  ): Promise<Entity> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.prismaService.checkRecordExistence(
        'entity',
        data.agent.connect.uuid,
      );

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
                  uuid: ownerData.agent.connect.uuid,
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
                      uuid: ownerData.agent.connect.uuid,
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
      const owner = await prisma.entity.findUnique({
        where,
        select: { type: true, deletedAt: true },
      });

      if (!owner) {
        throw new NotFoundException('Property owner not found');
      }

      if (owner.deletedAt) {
        throw new GoneException(
          'The property owner has been deleted and cannot be updated.',
        );
      }

      if (owner.type !== EntityType.OWNER) {
        throw new ForbiddenException(
          'The specified entity is not a property owner. Please verify the entity type and try again.',
        );
      }

      const response = await prisma.entity.update({
        where,
        data,
        select,
      });

      return response;
    });
  }
}
