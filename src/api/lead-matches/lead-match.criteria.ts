import type { EntityWhereUniqueInput } from '@/api/entities/dto';
import { LeadInterestQuery } from '@/api/lead-interests/lead-interest.query';
import type { PropertyDetailsForMatch } from '@/api/lead-matches/types';
import type { AuthUser } from '@/shared/auth/models';

export class LeadMatchCriteria {
  private query: LeadInterestQuery;
  private createdBy: EntityWhereUniqueInput;
  private propertyDetails: PropertyDetailsForMatch;

  constructor(
    createdBy: EntityWhereUniqueInput,
    propertyDetails: PropertyDetailsForMatch,
  ) {
    this.createdBy = createdBy;
    this.propertyDetails = propertyDetails;
  }

  public apply() {
    this.query = new LeadInterestQuery(
      [],
      {
        deletedAt: null,
      },
      {} as AuthUser,
      { bypassDefaultFilters: true },
    );

    this.query.filterByActive();
    this.applyBaseCriteria().applyLocationCriterion().applyPriceCriterion();
  }

  public getQuery(): ReturnType<LeadInterestQuery['build']> {
    if (!this.query) {
      throw new Error('Query has not been built. Call apply(user) first');
    }

    return this.query.build();
  }

  private applyBaseCriteria(): this {
    this.query
      .selectLead(['uuid', 'firstName', 'lastName', 'avatar'])
      .selectLeadProfession(['name'])
      .filterByLeadCreatedBy(this.createdBy);

    return this;
  }

  private applyLocationCriterion(): this {
    this.query.filterByCity(this.propertyDetails.city);

    return this;
  }

  private applyPriceCriterion(): this {
    this.query
      .filterByMinBudgetLte(this.propertyDetails.price)
      .filterByMaxBudgetGte(this.propertyDetails.price)
      .filterByBudgetCurrency(this.propertyDetails.currency);

    return this;
  }
}
