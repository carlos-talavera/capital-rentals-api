import { ForbiddenException, Injectable } from '@nestjs/common';
import { EntityType } from '@prisma/client';
import { EntityWhereUniqueInput } from 'src/api/entities/dto';
import { Entity, EntitySelect } from 'src/api/entities/models';
import { AuthUser } from 'src/shared/auth/models';
import { PrismaService } from 'src/shared/modules';
import {
  checkRecordExistence,
  formatCitiesForConnection,
  PrismaTransactionClient,
} from 'src/shared/utils';
import { LeadCreateInput, LeadUpdateInput } from './dto';

@Injectable()
export class LeadService {
  constructor(private prismaService: PrismaService) {}

  async create(
    data: LeadCreateInput,
    { select }: EntitySelect,
    user: AuthUser,
  ): Promise<Entity> {
    return this.prismaService.$transaction(async (prisma) => {
      const { interests, ...leadData } = data;
      const { interestDetails, cities, moveInDate, ...interestData } =
        interests;

      const response = await prisma.entity.create({
        data: {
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
        },
        select,
      });

      return response;
    });
  }

  // TODO: add validation to check if the user is allowed to update the lead
  async update(
    data: LeadUpdateInput,
    where: EntityWhereUniqueInput,
    { select }: EntitySelect,
  ): Promise<Entity> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensureLeadIsUpdatable(prisma, where.uuid);

      const response = await prisma.entity.update({
        where,
        data,
        select,
      });

      return response;
    });
  }

  private async ensureLeadIsUpdatable(
    prisma: PrismaTransactionClient,
    leadUuid: string,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'entity', leadUuid);

    const lead = await prisma.entity.findUnique({
      where: {
        uuid: leadUuid,
      },
      select: {
        type: true,
      },
    });

    if (lead.type !== EntityType.LEAD) {
      throw new ForbiddenException(
        'The specified entity is not a lead. Please verify the entity type and try again.',
      );
    }
  }
}
