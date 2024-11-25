import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { FilterTransformationService, PrismaService } from 'src/shared/modules';
import { formatCitiesForConnection } from 'src/shared/utils';
import {
  LeadInterestCreateInput,
  LeadInterestsArgs,
  LeadInterestUpdateInput,
  LeadInterestWhereUniqueInput,
} from './dto';
import { LeadInterest, LeadInterestSelect } from './models';

@Injectable()
export class LeadInterestService {
  private filter: Prisma.EntityInterestWhereInput = {};

  constructor(
    private prismaService: PrismaService,
    private filterTransformationService: FilterTransformationService,
  ) {}

  async findAll(
    args: LeadInterestsArgs,
    { select }: LeadInterestSelect,
  ): Promise<LeadInterest[]> {
    args.where = this.filterTransformationService.transformWhere(args.where);
    const filter = this.addExtraFilters(args.where)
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
      await this.ensureLeadInterestIsCreatable(data);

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
      await this.ensureLeadInterestIsUpdatable(where, data);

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

  addNonDeletedFilter(): this {
    this.filter = {
      ...this.filter,
      deletedAt: null,
    };

    return this;
  }

  addExtraFilters(filters: Prisma.EntityInterestWhereInput): this {
    this.filter = {
      ...this.filter,
      ...filters,
    };

    return this;
  }

  buildFilter(): Prisma.EntityInterestWhereInput {
    const builtFilter = this.filter;
    this.filter = {};
    return builtFilter;
  }

  private async ensureLeadInterestIsCreatable(
    data: LeadInterestCreateInput,
  ): Promise<void> {
    await this.prismaService.checkRecordExistence(
      'entity',
      data.entity.connect.uuid,
    );

    for (const cityUuid of data.cities) {
      await this.prismaService.checkRecordExistence('city', cityUuid);
    }
  }

  private async ensureLeadInterestIsUpdatable(
    where: LeadInterestWhereUniqueInput,
    data: LeadInterestUpdateInput,
  ): Promise<void> {
    await this.prismaService.checkRecordExistence('entityInterest', where.uuid);

    for (const cityUuid of data.citiesToAdd) {
      await this.prismaService.checkRecordExistence('city', cityUuid);
    }
  }
}
