import {
  ForbiddenException,
  GoneException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { EntityType, InviteStatus } from '@prisma/client';
import { EntityWhereUniqueInput } from 'src/api/entities/dto';
import { Entity, EntitySelect } from 'src/api/entities/models';
import { PrismaService } from 'src/shared/modules';
import { formatCitiesForConnection } from 'src/shared/utils';
import { LeadCreateInput, LeadUpdateInput } from './dto';

@Injectable()
export class LeadService {
  constructor(private prismaService: PrismaService) {}

  async create(
    data: LeadCreateInput,
    { select }: EntitySelect,
  ): Promise<Entity> {
    return this.prismaService.$transaction(async (prisma) => {
      const agent = await prisma.entity.findUnique({
        where: {
          uuid: data.agent.connect.uuid,
        },
        select: {
          deletedAt: true,
        },
      });

      if (agent.deletedAt) {
        throw new GoneException(
          'The agent has been deleted and a new lead cannot be created.',
        );
      }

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
                  uuid: leadData.agent.connect.uuid,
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
      const lead = await prisma.entity.findUnique({
        where,
        select: { type: true, deletedAt: true },
      });

      if (!lead) {
        throw new NotFoundException('Lead not found');
      }

      if (lead.deletedAt) {
        throw new GoneException(
          'The lead has been deleted and cannot be updated.',
        );
      }

      if (lead.type !== EntityType.LEAD) {
        throw new ForbiddenException(
          'The specified entity is not a lead. Please verify the entity type and try again.',
        );
      }

      const response = await prisma.entity.update({
        where,
        data,
        select,
      });

      return response;
    });
  }
}
