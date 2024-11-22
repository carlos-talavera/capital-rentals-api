import { ForbiddenException, Injectable } from '@nestjs/common';
import { EntityType, InviteStatus, Prisma, PrismaClient } from '@prisma/client';
import * as GraphQLUpload from 'graphql-upload/GraphQLUpload.js';
import { FileService, FilterService, PrismaService } from 'src/shared/modules';
import { Entity } from '../entities/models';
import {
  PropertiesArgs,
  PropertyArgs,
  PropertyCreateInput,
  PropertyUpdateInput,
  PropertyWhereInput,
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
    return await this.prismaService.property.findFirst({
      where: this.addSoftDeleteFilter(args.where),
      select,
    });
  }

  async findAll(
    args: PropertiesArgs,
    { select }: PropertySelect,
  ): Promise<Property[]> {
    args.where = this.filterService.transformWhere(args.where);
    args.where = this.addSoftDeleteFilter(args.where);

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

  private addSoftDeleteFilter(where: PropertyWhereInput): PropertyWhereInput {
    return {
      ...where,
      deletedAt: null,
      media: {
        every: {
          deletedAt: null,
        },
      },
    };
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
  ): Promise<Prisma.PropertyUpdateInput> {
    const updateData: Prisma.PropertyUpdateInput = {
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

    if (data.mediaToRemove && data.mediaToRemove.length > 0) {
      updateData.media.updateMany = {
        where: {
          uuid: {
            in: data.mediaToRemove,
          },
        },
        data: {
          deletedAt: new Date(),
        },
      };
    }

    return updateData;
  }
}
