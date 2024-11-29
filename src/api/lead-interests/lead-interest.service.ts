import { Injectable } from '@nestjs/common';
import { LeadService } from 'src/api/leads/lead.service';
import { AuthUser } from 'src/shared/auth/models';
import { FilterTransformationService, PrismaService } from 'src/shared/modules';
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
    private prismaService: PrismaService,
    private filterTransformationService: FilterTransformationService,
    private leadService: LeadService,
  ) {}

  async findAll(
    { where, ...args }: LeadInterestsArgs,
    { select }: LeadInterestSelect,
  ): Promise<LeadInterest[]> {
    where = this.filterTransformationService.transformWhere(where);
    const query = new LeadInterestQuery(select, where, args);
    query.filterByNonDeleted();

    return this.prismaService.entityInterest.findMany(query.build());
  }

  async create(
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

  async update(
    data: LeadInterestUpdateInput,
    where: LeadInterestWhereUniqueInput,
    { select }: LeadInterestSelect,
    user: AuthUser,
  ): Promise<LeadInterest> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensureLeadInterestIsUpdatable(prisma, where.uuid, user);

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
      data.entity.connect.uuid,
      user,
    );
  }

  private async ensureLeadInterestIsUpdatable(
    prisma: PrismaTransactionClient,
    leadInterestUuid: string,
    user: AuthUser,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'entityInterest', leadInterestUuid);

    const query = new LeadInterestQuery([], { uuid: leadInterestUuid });
    query.selectEntity(['uuid']);
    query.filterByNonDeleted();

    const leadInterest = await prisma.entityInterest.findUnique(
      query.buildUnique(),
    );

    await this.leadService.ensureLeadIsUpdatable(
      prisma,
      leadInterest.entity.uuid,
      user,
    );
  }
}
