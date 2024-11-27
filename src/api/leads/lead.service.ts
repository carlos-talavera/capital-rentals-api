import { ForbiddenException, Injectable } from '@nestjs/common';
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
import { LeadCreateInput, LeadUpdateInput } from './dto';

@Injectable()
export class LeadService {
  constructor(
    private prismaService: PrismaService,
    private entityService: EntityService,
  ) {}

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

    const query = new EntityQuery();
    query.selectType();
    query.selectCreatedByUuid();
    query.filterByUuid(leadUuid);

    const { select, whereUnique } = query.build();

    const lead = await prisma.entity.findUnique({ select, where: whereUnique });

    if (lead.type !== EntityType.LEAD) {
      throw new ForbiddenException(
        'The specified entity is not a lead. Please verify the entity type and try again.',
      );
    }

    if (lead.createdBy.uuid !== user.entity.uuid) {
      throw new ForbiddenException(
        'You do not have permission to update this lead.',
      );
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
