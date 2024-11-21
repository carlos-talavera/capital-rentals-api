import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { EntityType, InviteStatus, PrismaClient } from '@prisma/client';
import * as GraphQLUpload from 'graphql-upload/GraphQLUpload.js';
import { FileService, FilterService, PrismaService } from 'src/shared/modules';
import { Entity } from '../entities/models';
import {
  PropertiesArgs,
  PropertyArgs,
  PropertyCreateInput,
  PropertyUpdateInput,
  PropertyWhereUniqueInput,
} from './dto';
import { Property, PropertySelect } from './models';

@Injectable()
export class PropertyService {
  constructor(
    private prismaService: PrismaService,
    private filterService: FilterService,
    private fileService: FileService,
  ) {}

  async findOne(
    args: PropertyArgs,
    { select }: PropertySelect,
  ): Promise<Property> {
    return this.prismaService.property.findUnique({ ...args, select });
  }

  async findAll(
    args: PropertiesArgs,
    { select }: PropertySelect,
  ): Promise<Property[]> {
    args.where = this.filterService.transformWhere(args.where);

    return this.prismaService.property.findMany({ ...args, select });
  }

  async create(
    data: PropertyCreateInput,
    { select }: PropertySelect,
  ): Promise<Property> {
    return this.prismaService.$transaction(async (prisma) => {
      const owner = await this.ensurePropertyIsCreatable(prisma, data);

      const uploadedMediaUrls = await this.fileService.uploadMany(data.media);

      const response = await prisma.property.create({
        data: {
          ...data,
          accesses: {
            create: {
              status: InviteStatus.ACCEPTED,
              agent: {
                connect: {
                  uuid: owner.connections[0].uuid, // TODO: fix this using authenticated user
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
              ...data.details,
            },
          },
        },
        select,
      });

      return response;
    });
  }

  async update(
    data: PropertyUpdateInput,
    where: PropertyWhereUniqueInput,
    { select }: PropertySelect,
  ): Promise<Property> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensurePropertyIsUpdatable(prisma, where, data.mediaToRemove);

      const { mediaToAdd, mediaToRemove, ...rest } = data;

      const uploadedMediaUrls = await this.uploadMediaForUpdate(mediaToAdd);

      await this.softDeleteMedia(mediaToRemove);

      const updateData = await this.prepareUpdatePayload(
        rest,
        uploadedMediaUrls,
      );

      const response = await prisma.property.update({
        where,
        data: updateData,
        select,
      });

      return response;
    });
  }

  private async ensurePropertyIsCreatable(
    prisma: Partial<PrismaClient>,
    data: PropertyCreateInput,
  ): Promise<Entity> {
    await this.prismaService.checkRecordExistence(
      'entity',
      data.owner.connect.uuid,
    );

    const owner = await prisma.entity.findUnique({
      where: {
        uuid: data.owner.connect.uuid,
      },
      select: {
        type: true,
        connections: {
          where: {
            entity: {
              type: EntityType.AGENT,
            },
          },
          select: {
            uuid: true,
          },
        },
      },
    });

    if (owner.type === EntityType.LEAD) {
      throw new ForbiddenException('Leads cannot have properties.');
    }

    return owner;
  }

  private async ensurePropertyIsUpdatable(
    prisma: Partial<PrismaClient>,
    where: PropertyWhereUniqueInput,
    mediaToRemove?: string[],
  ) {
    await this.prismaService.checkRecordExistence('property', where.uuid);

    const property = await prisma.property.findUnique({
      where: {
        uuid: where.uuid,
        media: {
          every: {
            deletedAt: null,
          },
        },
      },
      select: {
        media: {
          select: {
            uuid: true,
          },
        },
      },
    });

    if (mediaToRemove && mediaToRemove.length > 0) {
      this.validateMediaExistenceForRemoval(property, mediaToRemove);
    }
  }

  private validateMediaExistenceForRemoval(
    property: Property,
    mediaToRemove: string[],
  ) {
    const mediaUuids = property.media.map((m) => m.uuid);
    const missingMedia = mediaToRemove.filter(
      (mediaUuid) => !mediaUuids.includes(mediaUuid),
    );

    if (missingMedia.length > 0) {
      throw new NotFoundException(
        'Some media was not found associated to the property',
      );
    }
  }

  private async uploadMediaForUpdate(
    mediaToAdd: GraphQLUpload[],
  ): Promise<string[]> {
    if (!mediaToAdd || mediaToAdd.length === 0) {
      return [];
    }
    return this.fileService.uploadMany(mediaToAdd);
  }

  private async softDeleteMedia(mediaToRemove: string[]) {
    if (!mediaToRemove || mediaToRemove.length === 0) {
      return;
    }

    await this.prismaService.propertyMedia.updateMany({
      where: {
        uuid: {
          in: mediaToRemove,
        },
      },
      data: {
        deletedAt: new Date(),
      },
    });
  }

  private async prepareUpdatePayload(
    data: PropertyUpdateInput,
    uploadedMediaUrls: string[],
  ) {
    const updateData: any = {
      ...data,
      media: {},
      details: {
        update: {
          data: {
            ...data.details,
          },
        },
      },
    };

    if (uploadedMediaUrls.length > 0) {
      updateData.media.create = uploadedMediaUrls.map((url) => ({
        url,
      }));
    }

    return updateData;
  }
}
