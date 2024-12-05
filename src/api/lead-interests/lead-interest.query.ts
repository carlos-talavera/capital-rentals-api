import { AuthUser } from 'src/shared/auth/models';
import { BaseQuery } from 'src/shared/queries/base';
import { QueryOptions } from 'src/shared/types';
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
    this.filterByLeadCreatedBy(user.entity.uuid);
  }

  filterByLead(uuid: string): this {
    this.addCondition({ entity: { uuid } });

    return this;
  }

  filterByCity(cityId: number): this {
    this.addNestedCondition('cities', 'some', { city: { id: cityId } });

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

  private filterByLeadCreatedBy(uuid: string): this {
    this.addCondition({ entity: { createdBy: { uuid } } });

    return this;
  }
}
