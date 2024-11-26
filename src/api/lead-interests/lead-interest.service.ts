import { Injectable } from '@nestjs/common';
import {
  FilterTransformationService,
  LeadInterestFilterService,
  PrismaService,
} from 'src/shared/modules';
import {
  checkRecordExistence,
  formatCitiesForConnection,
  PrismaTransactionClient,
} from 'src/shared/utils';
import {
  LeadInterestCreateInput,
  LeadInterestsArgs,
  LeadInterestUpdateInput,
  LeadInterestWhereUniqueInput,
} from './dto';
import { LeadInterest, LeadInterestSelect } from './models';

@Injectable()
export class LeadInterestService {
  constructor(
    private prismaService: PrismaService,
    private filterTransformationService: FilterTransformationService,
    private leadInterestFilterService: LeadInterestFilterService,
  ) {}

  async findAll(
    args: LeadInterestsArgs,
    { select }: LeadInterestSelect,
  ): Promise<LeadInterest[]> {
    args.where = this.filterTransformationService.transformWhere(args.where);
    const filter = this.leadInterestFilterService
      .addExtraFilters(args.where)
      .addNonDeletedFilter()
      .buildFilter();

    return this.prismaService.entityInterest.findMany({
      ...args,
      where: filter,
      select,
    });
  }

  // TODO: add validation to check if the user is allowed to create the lead interest
  async create(
    data: LeadInterestCreateInput,
    { select }: LeadInterestSelect,
  ): Promise<LeadInterest> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensureLeadInterestIsCreatable(prisma, data);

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

  // TODO: add validation to check if the user is allowed to update the lead interest
  async update(
    data: LeadInterestUpdateInput,
    where: LeadInterestWhereUniqueInput,
    { select }: LeadInterestSelect,
  ): Promise<LeadInterest> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensureLeadInterestIsUpdatable(prisma, where);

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
  ): Promise<void> {
    await checkRecordExistence(prisma, 'entity', data.entity.connect.uuid);

    // TODO: add validation to check if entity is a lead
  }

  private async ensureLeadInterestIsUpdatable(
    prisma: PrismaTransactionClient,
    where: LeadInterestWhereUniqueInput,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'entityInterest', where.uuid);
  }
}
