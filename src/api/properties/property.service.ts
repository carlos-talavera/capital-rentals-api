import {
  ForbiddenException,
  GoneException,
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

      const { mediaToAdd, ...rest } = data;

      const uploadedMediaUrls = await this.uploadMediaForUpdate(mediaToAdd);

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
    const owner = await prisma.entity.findUnique({
      where: {
        uuid: data.owner.connect.uuid,
      },
      select: {
        type: true,
        deletedAt: true,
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

    // TODO: use checkRecordExistence from prisma service
    if (!owner) {
      throw new NotFoundException('Owner not found.');
    }

    if (owner.deletedAt) {
      throw new GoneException(
        'The owner has been deleted and a new property cannot be created.',
      );
    }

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
    const property = await this.getProperty(prisma, where);

    this.checkPropertyIsActive(property);

    if (mediaToRemove && mediaToRemove.length > 0) {
      this.validateMediaExistenceForRemoval(property, mediaToRemove);
    }
  }

  private async getProperty(
    prisma: Partial<PrismaClient>,
    where: PropertyWhereUniqueInput,
  ) {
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
        deletedAt: true,
        media: {
          select: {
            uuid: true,
          },
        },
      },
    });

    if (!property) {
      throw new NotFoundException('Property not found');
    }

    return property;
  }

  private checkPropertyIsActive(property: Property) {
    if (property.deletedAt) {
      throw new GoneException(
        'The property has been deleted and cannot be updated.',
      );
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

  private async prepareUpdatePayload(
    data: PropertyUpdateInput,
    uploadedMediaUrls: string[],
  ) {
    const { mediaToRemove, ...rest } = data;

    const updateData: any = {
      ...rest,
      media: {},
      details: {
        update: {
          data: {
            ...data.details,
          },
        },
      },
    };

    if (mediaToRemove && mediaToRemove.length > 0) {
      updateData.media.deleteMany = {
        uuid: {
          in: data.mediaToRemove,
        },
      };
    }

    if (uploadedMediaUrls.length > 0) {
      updateData.media.create = uploadedMediaUrls.map((url) => ({
        url,
      }));
    }

    return updateData;
  }
}
