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
    args: LeadInterestsArgs,
    { select }: LeadInterestSelect,
  ): Promise<LeadInterest[]> {
    args.where = this.filterTransformationService.transformWhere(args.where);
    const query = new LeadInterestQuery({
      select,
      where: args.where,
      orderBy: args.orderBy,
    });
    query.filterByNonDeleted();

    const { where, orderBy, ...builtQuery } = query.build();

    return this.prismaService.entityInterest.findMany({
      ...args,
      select: builtQuery.select,
      where,
      orderBy,
    });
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

    const query = new LeadInterestQuery();
    query.selectEntityUuid();
    query.filterByUuid(leadInterestUuid);
    query.filterByNonDeleted();

    const { whereUnique, ...builtQuery } = query.build();

    const leadInterest = await prisma.entityInterest.findUnique({
      select: builtQuery.select,
      where: whereUnique,
    });

    await this.leadService.ensureLeadIsUpdatable(
      prisma,
      leadInterest.entity.uuid,
      user,
    );
  }
}
