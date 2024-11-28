import { ForbiddenException, Injectable } from '@nestjs/common';
import { EntityType, InviteStatus, Prisma } from '@prisma/client';
import * as GraphQLUpload from 'graphql-upload/GraphQLUpload.js';
import { EntityQuery } from 'src/api/entities/entity.query';
import { AuthUser } from 'src/shared/auth/models';
import { PROPERTY_MEDIA_KEY_PREFIX } from 'src/shared/constants';
import {
  FileService,
  FilterTransformationService,
  PrismaService,
} from 'src/shared/modules';
import { PrismaTransactionClient } from 'src/shared/types';
import { checkRecordExistence } from 'src/shared/utils';
import {
  PropertiesArgs,
  PropertyArgs,
  PropertyCreateInput,
  PropertyUpdateInput,
  PropertyWhereUniqueInput,
} from './dto';
import { Property, PropertySelect } from './models';
import { PropertyQuery } from './property.query';

@Injectable()
export class PropertyService {
  constructor(
    private prismaService: PrismaService,
    private filterTransformationService: FilterTransformationService,
    private fileService: FileService,
  ) {}

  async findOne(
    { where }: PropertyArgs,
    { select }: PropertySelect,
    user: AuthUser,
  ): Promise<Property> {
    const query = new PropertyQuery(select, where);
    query.filterByNonDeleted();
    query.filterByNonDeletedMedia();
    query.filterByAgentAccess(user.entity.uuid);

    return await this.prismaService.property.findFirst(query.build());
  }

  async findAll(
    { where, ...args }: PropertiesArgs,
    { select }: PropertySelect,
  ): Promise<Property[]> {
    where = this.filterTransformationService.transformWhere(where);
    const query = new PropertyQuery(select, where, args);
    // TODO: every filter must contain validations for only selected fields, so, include only
    // TODO: media if requested
    query.filterByNonDeleted().filterByNonDeletedMedia();

    return this.prismaService.property.findMany(query.build());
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

    // TODO: remove this when role guards are implemented
    const query = new EntityQuery(['type'], { uuid: data.owner.connect.uuid });
    query.filterByNonDeleted();

    const owner = await prisma.entity.findUnique(query.buildUnique());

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

    await this.checkPropertyAccess(prisma, propertyUuid, user);
  }

  private async checkPropertyAccess(
    prisma: PrismaTransactionClient,
    propertyUuid: string,
    user: AuthUser,
  ): Promise<void> {
    // TODO: fix this because this is not the right logic
    // const entityQuery = new EntityQuery(['type'], { uuid: user.entity.uuid });
    // entityQuery.selectCreatedByUuid();
    // const userEntity = await prisma.entity.findUnique(
    //   entityQuery.buildUnique(),
    // );
    // const propertyAccessQuery = new PropertyAccessQuery(['uuid'], {
    //   uuid: propertyUuid,
    //   status: InviteStatus.ACCEPTED,
    // });
    // propertyAccessQuery
    //   .beginOr()
    //   .filterByAgentUuid(user.entity.uuid)
    //   .markConditionalGroupBoundary()
    //   .filterByAgentCreatedByUuid(userEntity.createdBy.uuid)
    //   .endOr();
    // const { select: propertyAccessSelect, where: propertyAccessWhere } =
    //   propertyAccessQuery.build();
    // // Works regardless the type of the user, agent or agency
    // const userAccess = await prisma.propertyAccess.findFirst({
    //   select: propertyAccessSelect,
    //   where: propertyAccessWhere,
    // });
    // if (!userAccess) {
    //   throw new ForbiddenException('You do not have access to this property.');
    // }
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
