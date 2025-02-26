import {
  LeadInterestCreateInput,
  LeadInterestsArgs,
  LeadInterestUpdateInput,
  LeadInterestWhereUniqueInput,
} from '@/api/lead-interests/dto';
import { LeadInterestQuery } from '@/api/lead-interests/lead-interest.query';
import { LeadInterestValidator } from '@/api/lead-interests/lead-interest.validator';
import { LeadInterest, LeadInterestSelect } from '@/api/lead-interests/models';
import {
  LeadInterestCreateMutation,
  LeadInterestUpdateMutation,
} from '@/api/lead-interests/mutations';
import { AuthUser } from '@/shared/auth/models';
import { PrismaService } from '@/shared/modules';
import { Injectable } from '@nestjs/common';

@Injectable()
export class LeadInterestService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly leadInterestValidator: LeadInterestValidator,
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
      await this.leadInterestValidator.ensureIsCreatable(prisma, data, user);

      const {
        interestDetails: { residentialDetails, ...interestDetails },
        cities,
        moveInDate,
        ...createData
      } = data;

      const preCreateMutation = new LeadInterestCreateMutation(
        prisma,
        createData,
        select,
      );

      preCreateMutation
        .setMoveInDate(moveInDate)
        .setInterestDetails(interestDetails)
        .setCities(cities)
        .setInterestDetailsResidentialDetails(residentialDetails);

      const response = await prisma.entityInterest.create(
        preCreateMutation.build(),
      );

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
      await this.leadInterestValidator.ensureIsUpdatable(
        prisma,
        where,
        user,
        data,
      );

      const {
        interestDetails: { residentialDetails, ...interestDetails },
        citiesToAdd,
        citiesToRemove,
        moveInDate,
        ...updateData
      } = data;

      const preUpdateMutation = new LeadInterestUpdateMutation(
        prisma,
        updateData,
        select,
      );

      preUpdateMutation
        .setMoveInDate(moveInDate)
        .setInterestDetails(interestDetails)
        .setCitiesToAdd(citiesToAdd)
        .setCitiesToRemove(citiesToRemove)
        .setInterestDetailsResidentialDetails(residentialDetails);

      const response = await prisma.entityInterest.update({
        ...preUpdateMutation.build(),
        where,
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
      await this.leadInterestValidator.ensureIsUpdatable(prisma, where, user);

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
}
