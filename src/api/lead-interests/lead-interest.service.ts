import {
  LeadInterestCreateInput,
  LeadInterestsArgs,
  LeadInterestUpdateInput,
  LeadInterestWhereUniqueInput,
} from '@/api/lead-interests/dto';
import { LeadInterestQuery } from '@/api/lead-interests/lead-interest.query';
import { LeadInterest, LeadInterestSelect } from '@/api/lead-interests/models';
import { LeadService } from '@/api/leads/lead.service';
import { AuthUser } from '@/shared/auth/models';
import { PrismaService } from '@/shared/modules';
import { PrismaTransactionClient } from '@/shared/types';
import {
  checkRecordExistence,
  formatCitiesForConnection,
  validatePropertyDetailsUpdate,
} from '@/shared/utils';
import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';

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

      const createData = this.prepareCreatePayload(data);

      const response = await prisma.entityInterest.create({
        data: createData,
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
      await this.ensureLeadInterestIsUpdatable(prisma, where, user, data);

      const updateData = this.prepareUpdatePayload(data);

      const response = await prisma.entityInterest.update({
        where,
        data: updateData,
        select,
      });

      return response;
    });
  }

  public async delete(
    where: LeadInterestWhereUniqueInput,
    { select }: LeadInterestSelect,
    user: AuthUser,
  ): Promise<LeadInterest> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensureLeadInterestIsUpdatable(prisma, where, user);

      const deletedAt = new Date();

      const response = await prisma.entityInterest.update({
        where,
        data: {
          deletedAt,
          interestDetails: {
            update: {
              data: {
                deletedAt,
                residentialDetails: { update: { data: { deletedAt } } },
              },
            },
          },
          cities: {
            updateMany: {
              where: {},
              data: { deletedAt },
            },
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

    validatePropertyDetailsUpdate(data.interestDetails, data.propertyUses);
  }

  private async ensureLeadInterestIsUpdatable(
    prisma: PrismaTransactionClient,
    where: LeadInterestWhereUniqueInput,
    user: AuthUser,
    data?: LeadInterestUpdateInput,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'entityInterest', where.uuid);

    const query = new LeadInterestQuery(
      ['uuid', 'propertyUses'],
      { uuid: where.uuid },
      user,
    );

    const leadInterest = await prisma.entityInterest.findFirst(query.build());

    if (!leadInterest) {
      throw new NotFoundException('Lead interest not found');
    }

    if (!data) return;

    validatePropertyDetailsUpdate(
      data.interestDetails,
      leadInterest.propertyUses,
    );
  }

  private prepareCreatePayload(
    data: LeadInterestCreateInput,
  ): Prisma.EntityInterestCreateInput {
    const { interestDetails, cities, moveInDate, ...interestData } = data;

    const createData: Prisma.EntityInterestCreateInput = {
      ...interestData,
      moveInDate: new Date(moveInDate),
      interestDetails: {
        create: {
          ...interestDetails,
          residentialDetails: {},
        },
      },
      cities: {
        create: formatCitiesForConnection(cities),
      },
    };

    if (interestDetails.residentialDetails) {
      createData.interestDetails.create.residentialDetails = {
        create: interestDetails.residentialDetails,
      };
    }

    return createData;
  }

  private prepareUpdatePayload(
    data: LeadInterestUpdateInput,
  ): Prisma.EntityInterestUpdateInput {
    const {
      interestDetails,
      citiesToAdd,
      citiesToRemove,
      moveInDate,
      ...interestData
    } = data;

    const updateData: Prisma.EntityInterestUpdateInput = {
      ...interestData,
      moveInDate: new Date(moveInDate),
      interestDetails: {
        update: {
          data: {
            ...interestDetails,
            address: {
              update: interestDetails.address,
            },
            residentialDetails: {},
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
    };

    if (interestDetails.residentialDetails) {
      updateData.interestDetails.update.data.residentialDetails = {
        update: interestDetails.residentialDetails,
      };
    }

    return updateData;
  }
}
