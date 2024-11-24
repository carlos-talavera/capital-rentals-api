import { ForbiddenException, Injectable } from '@nestjs/common';
import { EntityType, InviteStatus, PrismaClient } from '@prisma/client';
import { EntityWhereUniqueInput } from 'src/api/entities/dto';
import { Entity, EntitySelect } from 'src/api/entities/models';
import { AuthUser } from 'src/shared/auth/models';
import { PrismaService } from 'src/shared/modules';
import { formatCitiesForConnection } from 'src/shared/utils';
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
      await this.ensureLeadIsCreatable(data, user);

      const { interests, ...leadData } = data;
      const { interestDetails, cities, moveInDate, ...interestData } =
        interests;

      const response = await prisma.entity.create({
        data: {
          ...leadData,
          type: EntityType.LEAD,
          connections: {
            create: {
              status: InviteStatus.ACCEPTED,
              entityOf: {
                connect: {
                  uuid: user.entity.uuid,
                },
              },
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
      await this.ensureLeadIsUpdatable(prisma, where);

      const response = await prisma.entity.update({
        where,
        data,
        select,
      });

      return response;
    });
  }

  private async ensureLeadIsCreatable(
    data: LeadCreateInput,
    user: AuthUser,
  ): Promise<void> {
    await this.prismaService.checkRecordExistence('entity', user.entity.uuid);

    for (const cityUuid of data.interests.cities) {
      await this.prismaService.checkRecordExistence('city', cityUuid);
    }
  }

  private async ensureLeadIsUpdatable(
    prisma: Partial<PrismaClient>,
    where: EntityWhereUniqueInput,
  ): Promise<void> {
    await this.prismaService.checkRecordExistence('entity', where.uuid);

    const lead = await prisma.entity.findUnique({
      where: {
        uuid: where.uuid,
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
