import { Injectable, NotFoundException } from '@nestjs/common';
import { EntityType, Prisma } from '@prisma/client';
import { EntityWhereUniqueInput } from 'src/api/entities/dto';
import { EntityService } from 'src/api/entities/entity.service';
import { Entity, EntitySelect } from 'src/api/entities/models';
import { AuthUser } from 'src/shared/auth/models';
import { PrismaService } from 'src/shared/modules';
import { PrismaTransactionClient } from 'src/shared/types';
import {
  checkRecordExistence,
  formatCitiesForConnection,
} from 'src/shared/utils';
import { EntityQuery } from '../entities/entity.query';
import { LeadArgs, LeadCreateInput, LeadsArgs, LeadUpdateInput } from './dto';
import { Lead, LeadSelect } from './models';

@Injectable()
export class LeadService {
  constructor(
    private prismaService: PrismaService,
    private entityService: EntityService,
  ) {}

  async findOne(
    { where }: LeadArgs,
    { select }: LeadSelect,
    user: AuthUser,
  ): Promise<Lead> {
    const query = new EntityQuery(select, where, user);
    query.filterByType(EntityType.LEAD);

    return this.prismaService.entity.findFirst(query.build());
  }

  async findAll(
    { where, ...args }: LeadsArgs,
    { select }: LeadSelect,
    user: AuthUser,
  ): Promise<Lead[]> {
    const query = new EntityQuery(select, where, user, args);
    query.filterByType(EntityType.LEAD);

    return this.prismaService.entity.findMany(query.build());
  }

  async create(
    data: LeadCreateInput,
    { select }: EntitySelect,
    user: AuthUser,
  ): Promise<Entity> {
    return this.prismaService.$transaction(async (prisma) => {
      const createData = await this.prepareCreatePayload(data, user);

      const response = await prisma.entity.create({
        data: createData,
        select,
      });

      return response;
    });
  }

  async update(
    data: LeadUpdateInput,
    where: EntityWhereUniqueInput,
    { select }: EntitySelect,
    user: AuthUser,
  ): Promise<Entity> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensureLeadIsUpdatable(prisma, where.uuid, user);

      const updateData = await this.prepareUpdatePayload(data);

      const response = await prisma.entity.update({
        where,
        data: updateData,
        select,
      });

      return response;
    });
  }

  async ensureLeadIsUpdatable(
    prisma: PrismaTransactionClient,
    leadUuid: string,
    user: AuthUser,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'entity', leadUuid);

    const query = new EntityQuery(
      ['uuid'],
      {
        uuid: leadUuid,
        type: EntityType.LEAD,
      },
      user,
    );

    const lead = await prisma.entity.findFirst(query.build());

    if (!lead) {
      throw new NotFoundException('Lead not found');
    }
  }

  private async prepareCreatePayload(
    data: LeadCreateInput,
    user: AuthUser,
  ): Promise<Prisma.EntityCreateInput> {
    const { interests, avatar, ...leadData } = data;
    const { interestDetails, cities, moveInDate, ...interestData } = interests;

    // TODO: use lead created ID to generate the key prefix
    const uploadedAvatarUrl = await this.entityService.uploadAvatar(avatar, 0);

    const createData: Prisma.EntityCreateInput = {
      ...leadData,
      type: EntityType.LEAD,
      createdBy: {
        connect: {
          uuid: user.entity.uuid,
        },
      },
      interests: {
        create: {
          ...interestData,
          moveInDate: new Date(moveInDate),
          interestDetails: {
            create: {
              ...interestDetails,
            },
          },
          cities: {
            create: formatCitiesForConnection(cities),
          },
        },
      },
    };

    if (uploadedAvatarUrl) {
      createData.avatar = uploadedAvatarUrl;
    }

    return createData;
  }

  private async prepareUpdatePayload(
    data: LeadUpdateInput,
  ): Promise<Prisma.EntityUpdateInput> {
    const updateData: Prisma.EntityUpdateInput = data;

    // TODO: use lead updated ID to generate the key prefix
    const uploadedAvatarUrl = await this.entityService.uploadAvatar(
      data.avatar,
      0,
    );

    if (uploadedAvatarUrl) {
      updateData.avatar = uploadedAvatarUrl;
    }

    return updateData;
  }
}
