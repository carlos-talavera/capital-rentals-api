import { GoneException, Injectable, NotFoundException } from '@nestjs/common';
import { FilterService, PrismaService } from 'src/shared/modules';
import { formatCitiesForConnection } from 'src/shared/utils';
import { EntityWhereUniqueInput } from '../entities/dto';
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
    private filterService: FilterService,
  ) {}

  async findAll(
    args: LeadInterestsArgs,
    { select }: LeadInterestSelect,
  ): Promise<LeadInterest[]> {
    args.where = this.filterService.transformWhere(args.where);

    return this.prismaService.entityInterest.findMany({ ...args, select });
  }

  // TODO: add validation to check if the user is allowed to create the lead interest
  async create(
    data: LeadInterestCreateInput,
    { select }: LeadInterestSelect,
  ): Promise<LeadInterest> {
    return this.prismaService.$transaction(async (prisma) => {
      const lead = await prisma.entity.findUnique({
        where: {
          uuid: data.entity.connect.uuid,
        },
        select: {
          deletedAt: true,
        },
      });

      if (lead.deletedAt) {
        throw new GoneException(
          'Lead has been deleted and a new interest cannot be created',
        );
      }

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
      const entityInterest = await prisma.entityInterest.findUnique({
        where,
        select: {
          deletedAt: true,
        },
      });

      if (!entityInterest) {
        throw new NotFoundException('Lead interest not found');
      }

      if (entityInterest.deletedAt) {
        throw new GoneException(
          'Lead interest has been deleted and cannot be updated',
        );
      }

      const { interestDetails, cities, moveInDate, ...interestData } = data;

      const currentCities = await this.getCitiesForLeadInterest(where);

      const { citiesToAdd, citiesToRemove } = this.computeCityDifferences(
        currentCities,
        cities,
      );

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

  private async getCitiesForLeadInterest(
    where: EntityWhereUniqueInput,
  ): Promise<{ cityId: number; uuid: string }[]> {
    const currentCities = await this.prismaService.entityInterest.findUnique({
      where,
      select: {
        cities: {
          select: {
            cityId: true,
            city: {
              select: {
                uuid: true,
              },
            },
          },
        },
      },
    });

    const formattedCurrentCities =
      currentCities?.cities?.map((c) => ({
        cityId: c.cityId,
        uuid: c.city.uuid,
      })) || [];

    return formattedCurrentCities;
  }

  private computeCityDifferences(
    currentCities: { cityId: number; uuid: string }[],
    newCityUuids: string[],
  ): { citiesToAdd: string[]; citiesToRemove: number[] } {
    const currentCityUuids = currentCities.map((c) => c.uuid);

    const citiesToAdd = newCityUuids.filter(
      (uuid) => !currentCityUuids.includes(uuid),
    );
    const citiesToRemove = currentCities
      .filter((city) => !newCityUuids.includes(city.uuid))
      .map((city) => city.cityId);
    return { citiesToAdd, citiesToRemove };
  }
}
