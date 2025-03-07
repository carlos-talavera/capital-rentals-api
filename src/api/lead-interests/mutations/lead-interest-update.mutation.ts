import type { LeadInterestUpdateInput } from '@/api/lead-interests/dto';
import { LeadInterestQuery } from '@/api/lead-interests/lead-interest.query';
import type { LeadInterestSelect } from '@/api/lead-interests/models';
import type { AuthUser } from '@/shared/auth/models';
import { BaseMutation } from '@/shared/mutations/base';
import type { PrismaTransactionClient } from '@/shared/types';
import { formatCitiesForConnection } from '@/shared/utils';
import type { Prisma } from '@prisma/client';
import { isEmpty } from 'lodash';

export class LeadInterestUpdateMutation extends BaseMutation<
  Prisma.EntityInterestUpdateInput,
  LeadInterestSelect['select']
> {
  constructor(
    prisma: PrismaTransactionClient,
    data: Omit<
      LeadInterestUpdateInput,
      'moveInDate' | 'citiesToAdd' | 'citiesToRemove' | 'interestDetails'
    >,
    select: LeadInterestSelect['select'],
    user: AuthUser,
  ) {
    const activeDataSelect = !isEmpty(select)
      ? new LeadInterestQuery(select, {}, user).build().select
      : undefined;
    super(prisma, data, activeDataSelect, user);
  }

  public setMoveInDate(moveInDate: string): this {
    if (!moveInDate) {
      return this;
    }

    return this.merge({
      moveInDate: new Date(moveInDate),
    });
  }

  public setInterestDetails(
    interestDetails: Omit<
      LeadInterestUpdateInput['interestDetails'],
      'address' | 'residentialDetails'
    >,
  ): this {
    if (isEmpty(interestDetails)) {
      return this;
    }

    return this.merge({
      interestDetails: {
        update: {
          data: interestDetails,
        },
      },
    });
  }

  public setCitiesToAdd(cities: string[]): this {
    if (isEmpty(cities)) {
      return this;
    }

    return this.merge({
      cities: {
        create: formatCitiesForConnection(cities),
      },
    });
  }

  public setCitiesToRemove(cities: number[]): this {
    if (isEmpty(cities)) {
      return this;
    }

    return this.merge({
      cities: {
        deleteMany: { cityId: { in: cities } },
      },
    });
  }

  public setResidentialDetails(
    residentialDetails: LeadInterestUpdateInput['interestDetails']['residentialDetails'],
  ): this {
    if (isEmpty(residentialDetails)) {
      return this;
    }

    return this.merge({
      interestDetails: {
        update: {
          data: {
            residentialDetails: {
              update: {
                data: residentialDetails,
              },
            },
          },
        },
      },
    });
  }
}
