import { ForbiddenException, Injectable } from '@nestjs/common';
import { EntityType } from '@prisma/client';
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
    const { property, ...ownerData } = data;

    const uploadedMediaUrls = await this.fileService.uploadMany(property.media);

    const response = await this.prismaService.entity.create({
      data: {
        ...ownerData,
        type: EntityType.OWNER,
        properties: {
          create: {
            ...property,
            user: {
              connect: {
                uuid: ownerData.agent.connect.uuid,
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
        select: { type: true },
      });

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
