import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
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
import { AgencyService } from '../agencies/agency.service';
import { AgentService } from '../agents/agent.service';
import { Entity } from '../entities/models';
import { PropertyAccessQuery } from '../property-accesses/property-access.query';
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
    private agencyService: AgencyService,
    private agentService: AgentService,
  ) {}

  async findOne(
    { where }: PropertyArgs,
    { select }: PropertySelect,
    user: AuthUser,
  ): Promise<Property> {
    const query = new PropertyQuery(select, where);
    query
      .filterByNonDeleted()
      .filterByNonDeletedMedia()
      .filterByAgentAccess(user.entity.uuid);

    return this.prismaService.property.findFirst(query.build());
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
      await this.ensurePropertyIsCreatable(prisma, data, user);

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

  private async ensurePropertyIsCreatable(
    prisma: PrismaTransactionClient,
    data: PropertyCreateInput,
    user: AuthUser,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'entity', data.owner.connect.uuid);
    await checkRecordExistence(prisma, 'city', data.city.connect.uuid);

    const query = new EntityQuery(['type'], { uuid: data.owner.connect.uuid });
    query.filterByNonDeleted().filterByCreatedByUuid(user.entity.uuid);

    const owner = await prisma.entity.findUnique(query.buildUnique());

    if (!owner) {
      throw new NotFoundException('Owner not found');
    }

    // TODO: remove this when role guards are implemented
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
    const hasDirectAccess = await this.checkPropertyDirectAccess(
      prisma,
      propertyUuid,
      user,
    );

    if (hasDirectAccess) return;

    const hasIndirectAccess = await this.checkPropertyIndirectAccess(
      prisma,
      propertyUuid,
      user,
    );

    if (!hasIndirectAccess) {
      throw new ForbiddenException('You do not have access to this property.');
    }
  }

  private async checkPropertyDirectAccess(
    prisma: PrismaTransactionClient,
    propertyUuid: string,
    user: AuthUser,
  ): Promise<boolean> {
    const query = new PropertyAccessQuery(['uuid'], {
      uuid: propertyUuid,
      status: InviteStatus.ACCEPTED,
    });
    query.filterByAgentUuid(user.entity.uuid);

    const directAccess = await prisma.propertyAccess.findFirst(query.build());

    return !!directAccess;
  }

  private async checkPropertyIndirectAccess(
    prisma: PrismaTransactionClient,
    propertyUuid: string,
    user: AuthUser,
  ): Promise<boolean> {
    let agency = {} as Entity;

    if (user.entity.type === EntityType.AGENT) {
      agency = await this.agentService.getAgency(prisma, user.entity.uuid);
    } else {
      agency = user.entity;
    }

    const agencyAgents = await this.agencyService.getAgents(
      prisma,
      agency.uuid,
    );

    const query = new PropertyAccessQuery(['uuid'], {
      uuid: propertyUuid,
      status: InviteStatus.ACCEPTED,
    });

    query.filterByAgentUuidIn(agencyAgents.map((agent) => agent.uuid));

    const indirectAccess = await prisma.propertyAccess.findFirst(query.build());

    return !!indirectAccess;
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
