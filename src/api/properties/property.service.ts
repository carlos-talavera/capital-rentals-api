import { ForbiddenException, Injectable } from '@nestjs/common';
import { EntityType, InviteStatus, Prisma } from '@prisma/client';
import * as GraphQLUpload from 'graphql-upload/GraphQLUpload.js';
import { AuthUser } from 'src/shared/auth/models';
import { PROPERTY_MEDIA_KEY_PREFIX } from 'src/shared/constants';
import {
  FileService,
  FilterTransformationService,
  PrismaService,
  PropertyFilterService,
} from 'src/shared/modules';
import {
  checkRecordExistence,
  PrismaTransactionClient,
} from 'src/shared/utils';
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
    private filterTransformationService: FilterTransformationService,
    private fileService: FileService,
    private propertyFilterService: PropertyFilterService,
  ) {}

  async findOne(
    args: PropertyArgs,
    { select }: PropertySelect,
    user: AuthUser,
  ): Promise<Property> {
    const filter = this.propertyFilterService
      .addExtraFilters(args.where)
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
    const filter = this.propertyFilterService
      .addExtraFilters(args.where)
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

      // TODO: use property created ID to generate the key prefix
      const uploadedMediaUrls = await this.fileService.uploadMany(
        data.media,
        `${PROPERTY_MEDIA_KEY_PREFIX}/0`,
      );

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

      // TODO: use property updated ID to generate the key prefix
      const uploadedMediaUrls = await this.uploadMediaForUpdate(mediaToAdd, 0);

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

  // TODO: check if the user is the agent who created the owner
  private async ensurePropertyIsCreatable(
    prisma: PrismaTransactionClient,
    data: PropertyCreateInput,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'entity', data.owner.connect.uuid);

    await checkRecordExistence(prisma, 'city', data.city.connect.uuid);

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
    prisma: PrismaTransactionClient,
    propertyUuid: string,
    user: AuthUser,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'property', propertyUuid);

    // TODO: add validation to check if I have access or my agency has access
    // TODO: and status is ACCEPTED

    const filter = this.propertyFilterService
      .addExtraFilters({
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
    propertyId: number,
  ): Promise<string[]> {
    if (!mediaToAdd || mediaToAdd.length === 0) {
      return [];
    }
    // TODO: use property ID to generate the key prefix
    return this.fileService.uploadMany(
      mediaToAdd,
      `${PROPERTY_MEDIA_KEY_PREFIX}/${propertyId}`,
    );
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
