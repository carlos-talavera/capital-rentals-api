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

    this.data.moveInDate = new Date(moveInDate);

    return this;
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

    this.data.interestDetails = {
      ...this.data.interestDetails,
      create: interestDetails,
    };

    return this;
  }

  public setCities(cities: string[]): this {
    if (isEmpty(cities)) {
      return this;
    }

    if (!this.data.cities) {
      this.data.cities = {};
    }

    this.data.cities = {
      create: formatCitiesForConnection(cities),
    };

    return this;
  }

  public setInterestDetailsResidentialDetails(
    residentialDetails: LeadInterestUpdateInput['interestDetails']['residentialDetails'],
  ): this {
    if (isEmpty(residentialDetails)) {
      return this;
    }

    if (!this.data.interestDetails) {
      this.data.interestDetails = { create: {} };
    }

    this.data.interestDetails.create.residentialDetails = {
      create: residentialDetails,
    };

    return this;
  }
}
