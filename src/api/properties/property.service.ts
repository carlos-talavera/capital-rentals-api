import { Injectable } from '@nestjs/common';
import { InviteStatus, Prisma } from '@prisma/client';
import { PropertyAccessService } from 'src/api/property-accesses/property-access.service';
import { AuthUser } from 'src/shared/auth/models';
import { PrismaService } from 'src/shared/modules';
import { PrismaTransactionClient } from 'src/shared/types';
import { checkRecordExistence } from 'src/shared/utils';
import { AgentService } from '../agents/agent.service';
import { PropertyMediaService } from '../property-media/property-media.service';
import { PropertyOwnerService } from '../property-owners/property-owner.service';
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
    private readonly prismaService: PrismaService,
    private readonly agentService: AgentService,
    private readonly propertyMediaService: PropertyMediaService,
    private readonly propertyOwnerService: PropertyOwnerService,
    private readonly propertyAccessService: PropertyAccessService,
  ) {}

  public async findOne(
    { where }: PropertyArgs,
    { select }: PropertySelect,
    user: AuthUser,
  ): Promise<Property> {
    const query = new PropertyQuery(select, where, user);

    return this.prismaService.property.findFirst(query.build());
  }

  public async findAll(
    { where, ...args }: PropertiesArgs,
    { select }: PropertySelect,
    user: AuthUser,
  ): Promise<Property[]> {
    return this.prismaService.$transaction(async (prisma) => {
      if (where.agency)
        await this.agentService.validateIsPartOfAgency(
          prisma,
          where.agency.connect,
          user,
        );

      const query = new PropertyQuery(select, where, user, args);

      return this.prismaService.property.findMany(query.build());
    });
  }

  public async create(
    data: PropertyCreateInput,
    { select }: PropertySelect,
    user: AuthUser,
  ): Promise<Property> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensurePropertyIsCreatable(prisma, data, user);

      // TODO: use property created ID to generate the key prefix
      const uploadedMediaUrls = await this.propertyMediaService.upload(
        data.media,
        0,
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

  public async update(
    data: PropertyUpdateInput,
    where: PropertyWhereUniqueInput,
    { select }: PropertySelect,
    user: AuthUser,
  ): Promise<Property> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensurePropertyIsUpdatable(prisma, where, user);
      const { mediaToAdd, ...rest } = data;

      // TODO: use property updated ID to generate the key prefix
      const uploadedMediaUrls = await this.propertyMediaService.upload(
        mediaToAdd,
        0,
      );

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
    await checkRecordExistence(prisma, 'city', data.city.connect.uuid);

    await this.propertyOwnerService.ensurePropertyOwnerIsUpdatable(
      prisma,
      data.owner.connect,
      user,
    );

    // TODO: remove this when role guards are implemented
    // if (owner.type === EntityType.LEAD) {
    //   throw new ForbiddenException('Leads cannot have properties.');
    // }
  }

  private async ensurePropertyIsUpdatable(
    prisma: PrismaTransactionClient,
    where: PropertyWhereUniqueInput,
    user: AuthUser,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'property', where.uuid);

    await this.propertyAccessService.authorizePropertyAccess(
      prisma,
      where,
      user,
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
