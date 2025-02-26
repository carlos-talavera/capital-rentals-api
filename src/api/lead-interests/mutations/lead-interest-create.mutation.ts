import type {
  LeadInterestCreateInput,
  LeadInterestUpdateInput,
} from '@/api/lead-interests/dto';
import type { LeadInterestSelect } from '@/api/lead-interests/models';
import type { AuthUser } from '@/shared/auth/models';
import { BaseMutation } from '@/shared/mutations/base';
import type { PrismaTransactionClient } from '@/shared/types';
import { formatCitiesForConnection } from '@/shared/utils';
import type { Prisma } from '@prisma/client';
import { isEmpty } from 'lodash';

export class LeadInterestCreateMutation extends BaseMutation<
  Prisma.EntityInterestCreateInput,
  LeadInterestSelect['select']
> {
  constructor(
    prisma: PrismaTransactionClient,
    data: Omit<
      LeadInterestCreateInput,
      'moveInDate' | 'cities' | 'interestDetails'
    >,
    select?: LeadInterestSelect['select'],
    user?: AuthUser,
  ) {
    super(prisma, data, select, user);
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
        create: interestDetails,
      },
    });
  }

  public setCities(cities: string[]): this {
    if (isEmpty(cities)) {
      return this;
    }

    return this.merge({
      cities: {
        create: formatCitiesForConnection(cities),
      },
    });
  }

  public setInterestDetailsResidentialDetails(
    residentialDetails: LeadInterestUpdateInput['interestDetails']['residentialDetails'],
  ): this {
    if (isEmpty(residentialDetails)) {
      return this;
    }

    return this.merge({
      interestDetails: {
        create: {
          residentialDetails: {
            create: residentialDetails,
          },
        },
      },
    });
  }
}
