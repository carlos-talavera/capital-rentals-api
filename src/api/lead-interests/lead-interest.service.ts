import { Injectable, NotFoundException } from '@nestjs/common';
import { LeadService } from 'src/api/leads/lead.service';
import { AuthUser } from 'src/shared/auth/models';
import { PrismaService } from 'src/shared/modules';
import { PrismaTransactionClient } from 'src/shared/types';
import {
  checkRecordExistence,
  formatCitiesForConnection,
} from 'src/shared/utils';
import {
  LeadInterestCreateInput,
  LeadInterestsArgs,
  LeadInterestUpdateInput,
  LeadInterestWhereUniqueInput,
} from './dto';
import { LeadInterestQuery } from './lead-interest.query';
import { LeadInterest, LeadInterestSelect } from './models';

@Injectable()
export class LeadInterestService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly leadService: LeadService,
  ) {}

  public async findAll(
    { where, ...args }: LeadInterestsArgs,
    { select }: LeadInterestSelect,
    user: AuthUser,
  ): Promise<LeadInterest[]> {
    const query = new LeadInterestQuery(select, where, user, args);

    return this.prismaService.entityInterest.findMany(query.build());
  }

  public async create(
    data: LeadInterestCreateInput,
    { select }: LeadInterestSelect,
    user: AuthUser,
  ): Promise<LeadInterest> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensureLeadInterestIsCreatable(prisma, data, user);

      const { interestDetails, cities, moveInDate, ...interestData } = data;

      const response = await prisma.entityInterest.create({
        data: {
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
        select,
      });

      return response;
    });
  }

  public async update(
    data: LeadInterestUpdateInput,
    where: LeadInterestWhereUniqueInput,
    { select }: LeadInterestSelect,
    user: AuthUser,
  ): Promise<LeadInterest> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensureLeadInterestIsUpdatable(prisma, where, user);

      const {
        interestDetails,
        citiesToAdd,
        citiesToRemove,
        moveInDate,
        ...interestData
      } = data;

      const response = await prisma.entityInterest.update({
        where,
        data: {
          ...interestData,
          moveInDate: new Date(moveInDate),
          interestDetails: {
            update: {
              data: {
                ...interestDetails,
              },
            },
          },
          cities: {
            deleteMany: {
              cityId: {
                in: citiesToRemove,
              },
            },
            create: formatCitiesForConnection(citiesToAdd),
          },
        },
        select,
      });

      return response;
    });
  }

  private async ensureLeadInterestIsCreatable(
    prisma: PrismaTransactionClient,
    data: LeadInterestCreateInput,
    user: AuthUser,
  ): Promise<void> {
    await this.leadService.ensureLeadIsUpdatable(
      prisma,
      data.entity.connect,
      user,
    );
  }

  private async ensureLeadInterestIsUpdatable(
    prisma: PrismaTransactionClient,
    where: LeadInterestWhereUniqueInput,
    user: AuthUser,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'entityInterest', where.uuid);

    const query = new LeadInterestQuery(['uuid'], { uuid: where.uuid }, user);

    const leadInterest = await prisma.entityInterest.findFirst(query.build());

    if (!leadInterest) {
      throw new NotFoundException('Lead interest not found');
    }
  }
}
