import { ForbiddenException, Injectable } from '@nestjs/common';
import { EntityType, InviteStatus, Prisma, PrismaClient } from '@prisma/client';
import * as GraphQLUpload from 'graphql-upload/GraphQLUpload.js';
import { AuthUser } from 'src/shared/auth/models';
import {
  FileService,
  FilterTransformationService,
  PrismaService,
} from 'src/shared/modules';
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
  private filter: Prisma.PropertyWhereInput = {};

  constructor(
    private prismaService: PrismaService,
    private filterTransformationService: FilterTransformationService,
    private fileService: FileService,
  ) {}

  async findOne(
    args: PropertyArgs,
    { select }: PropertySelect,
    user: AuthUser,
  ): Promise<Property> {
    const filter = this.addExtraFilters(args.where)
      .addNonDeletedFilter()
      .addNonDeletedMediaFilter()
      .addAgentAccessFilter(user.entity.uuid)
      .buildFilter();

    return await this.prismaService.property.findFirst({
      where: filter,
      select,
    });
  }

  async findAll(
    args: PropertiesArgs,
    { select }: PropertySelect,
  ): Promise<Property[]> {
    args.where = this.filterTransformationService.transformWhere(args.where);
    const filter = this.addExtraFilters(args.where)
      .addNonDeletedFilter()
      .addNonDeletedMediaFilter()
      .buildFilter();

    return this.prismaService.property.findMany({
      ...args,
      where: filter,
      select,
    });
  }

  async create(
    data: PropertyCreateInput,
    { select }: PropertySelect,
    user: AuthUser,
  ): Promise<Property> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensurePropertyIsCreatable(prisma, data);

      const uploadedMediaUrls = await this.fileService.uploadMany(data.media);

      const response = await prisma.property.create({
        data: {
          ...data,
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
    user: AuthUser,
  ): Promise<Property> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensurePropertyIsUpdatable(prisma, where.uuid, user);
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

  addNonDeletedFilter(): this {
    this.filter = {
      ...this.filter,
      deletedAt: null,
    };

    return this;
  }

  addNonDeletedMediaFilter(): this {
    this.filter = {
      ...this.filter,
      media: {
        every: {
          deletedAt: null,
        },
      },
    };

    return this;
  }

  addAgentAccessFilter(uuid: string): this {
    this.filter = {
      ...this.filter,
      accesses: {
        some: {
          agent: {
            uuid,
          },
        },
      },
    };

    return this;
  }

  addExtraFilters(filters: Prisma.PropertyWhereInput): this {
    this.filter = {
      ...this.filter,
      ...filters,
    };

    return this;
  }

  buildFilter(): Prisma.PropertyWhereInput {
    const builtFilter = this.filter;
    this.filter = {};
    return builtFilter;
  }

  // TODO: check if the user is the agent who created the owner
  private async ensurePropertyIsCreatable(
    prisma: Partial<PrismaClient>,
    data: PropertyCreateInput,
  ): Promise<void> {
    await this.prismaService.checkRecordExistence(
      'entity',
      data.owner.connect.uuid,
    );

    await this.prismaService.checkRecordExistence(
      'city',
      data.city.connect.uuid,
    );

    const owner = await prisma.entity.findUnique({
      where: {
        uuid: data.owner.connect.uuid,
      },
      select: {
        type: true,
      },
    });

    if (owner.type === EntityType.LEAD) {
      throw new ForbiddenException('Leads cannot have properties.');
    }
  }

  private async ensurePropertyIsUpdatable(
    prisma: Partial<PrismaClient>,
    propertyUuid: string,
    user: AuthUser,
  ): Promise<void> {
    await this.prismaService.checkRecordExistence('property', propertyUuid);

    const filter = this.addExtraFilters({
      uuid: propertyUuid,
    })
      .addAgentAccessFilter(user.entity.uuid)
      .buildFilter();

    const agentAccess = await prisma.property.findFirst({
      where: filter,
      select: { uuid: true },
    });

    if (!agentAccess) {
      throw new ForbiddenException('You do not have access to this property.');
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
