import type { LeadInterestUpdateInput } from '@/api/lead-interests/dto';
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

    if (!this.data.interestDetails) {
      this.data.interestDetails = { update: { data: {} } };
    }

    this.data.interestDetails.update.data = {
      ...this.data.interestDetails.update.data,
      ...interestDetails,
    };

    return this;
  }

  public setCitiesToAdd(cities: string[]): this {
    if (isEmpty(cities)) {
      return this;
    }

    if (!this.data.cities) {
      this.data.cities = {};
    }

    this.data.cities = { create: formatCitiesForConnection(cities) };

    return this;
  }

  public setCitiesToRemove(cities: number[]): this {
    if (isEmpty(cities)) {
      return this;
    }

    if (!this.data.cities) {
      this.data.cities = { deleteMany: {} };
    }

    this.data.cities.deleteMany = { cityId: { in: cities } };

    return this;
  }

  public setInterestDetailsResidentialDetails(
    residentialDetails: LeadInterestUpdateInput['interestDetails']['residentialDetails'],
  ): this {
    if (isEmpty(residentialDetails)) {
      return this;
    }

    if (!this.data.interestDetails) {
      this.data.interestDetails = { update: { data: {} } };
    }

    this.data.interestDetails.update.data.residentialDetails = {
      update: {
        data: residentialDetails,
      },
    };

    return this;
  }
}
