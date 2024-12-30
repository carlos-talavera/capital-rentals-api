import { AgentService } from '@/api/agents/agent.service';
import {
  PropertiesArgs,
  PropertyArgs,
  PropertyCreateInput,
  PropertyUpdateInput,
  PropertyWhereUniqueInput,
} from '@/api/properties/dto';
import { Property, PropertySelect } from '@/api/properties/models';
import { PropertyQuery } from '@/api/properties/property.query';
import { PropertyAccessService } from '@/api/property-accesses/property-access.service';
import { PropertyMediaService } from '@/api/property-media/property-media.service';
import { PropertyOwnerService } from '@/api/property-owners/property-owner.service';
import { AuthUser } from '@/shared/auth/models';
import { PrismaService } from '@/shared/modules';
import { PrismaTransactionClient } from '@/shared/types';
import { checkRecordExistence } from '@/shared/utils';
import { Injectable } from '@nestjs/common';
import { InviteStatus, Prisma } from '@prisma/client';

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
      if (where?.agency)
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

      const { agency, ...createData } = data;

      const response = await prisma.property.create({
        data: {
          ...createData,
          accesses: {
            create: {
              status: InviteStatus.ACCEPTED,
              agent: {
                connect: {
                  uuid: agency ? agency.connect.uuid : user.entity.uuid,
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

  public async delete(
    where: PropertyWhereUniqueInput,
    { select }: PropertySelect,
    user: AuthUser,
  ): Promise<Property> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensurePropertyIsDeletable(prisma, where, user);

      const deletedAt = new Date();

      const response = await prisma.property.update({
        where,
        data: {
          deletedAt: null,
          media: {
            updateMany: {
              where: {},
              data: {
                deletedAt,
              },
            },
          },
          accesses: {
            updateMany: {
              where: {},
              data: {
                deletedAt,
              },
            },
          },
          details: {
            update: {
              data: {
                deletedAt,
              },
            },
          },
          transactions: {
            updateMany: {
              where: {},
              data: {
                deletedAt,
              },
            },
          },
        },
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

  private async ensurePropertyIsDeletable(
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
