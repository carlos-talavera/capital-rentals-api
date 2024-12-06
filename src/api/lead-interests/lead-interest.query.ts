import { Currency, PropertyType, TransactionType } from '@prisma/client';
import { AuthUser } from 'src/shared/auth/models';
import { BaseQuery } from 'src/shared/queries/base';
import { QueryOptions } from 'src/shared/types';
import { Entity } from '../entities/models';
import { Profession } from '../professions/models';
import {
  LeadInterestOrderByInput,
  LeadInterestWhereInput,
  LeadInterestWhereUniqueInput,
} from './dto';
import { LeadInterestSelect } from './models';

export class LeadInterestQuery extends BaseQuery<
  LeadInterestSelect['select'],
  LeadInterestWhereInput,
  LeadInterestWhereUniqueInput,
  LeadInterestOrderByInput
> {
  constructor(
    select:
      | LeadInterestSelect['select']
      | (keyof LeadInterestSelect['select'])[],
    where: LeadInterestWhereInput,
    user: AuthUser,
    options?: QueryOptions<
      LeadInterestOrderByInput,
      LeadInterestWhereUniqueInput
    >,
  ) {
    super(select, where, user, options);

    if (options?.bypassDefaultFilters) {
      return;
    }

    this.filterByNonDeleted();

    if (this.where.agency) {
      this.filterByLeadCreatedBy(this.where.agency.connect.uuid);
    } else {
      this.filterByLeadCreatedBy(user.entity.uuid);
    }
  }

  selectLead(fields: (keyof Entity)[]): this {
    this.buildDeepSelect('entity', fields);

    return this;
  }

  selectLeadProfession(fields: (keyof Profession)[]): this {
    this.buildDeepSelect('entity.profession', fields);

    return this;
  }

  filterByBudgetCurrency(budgetCurrency: Currency): this {
    this.addCondition({ budgetCurrency });

    return this;
  }

  filterByDeal(deal: TransactionType): this {
    this.addCondition({ deal });

    return this;
  }

  filterByInterestDetailsType(type: PropertyType): this {
    this.addCondition({ interestDetails: { type } });

    return this;
  }

  filterByMinBudgetLessThanOrEqualTo(price: number): this {
    this.addCondition({ minBudget: { lte: price } });

    return this;
  }

  filterByMaxBudgetGreaterThanOrEqualTo(price: number): this {
    this.addCondition({ maxBudget: { gte: price } });

    return this;
  }

  filterByLeadCreatedBy(uuid: string): this {
    this.addNestedCondition('entity', 'createdBy', { uuid });

    return this;
  }

  filterByCity(cityId: number): this {
    this.addNestedCondition('cities', 'some', { city: { id: cityId } });

    return this;
  }
}
