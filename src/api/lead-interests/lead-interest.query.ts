import { CityWhereUniqueInput } from '@/api/cities/dto';
import { EntityWhereUniqueInput } from '@/api/entities/dto';
import { Entity } from '@/api/entities/models';
import {
  LeadInterestOrderByInput,
  LeadInterestWhereInput,
  LeadInterestWhereUniqueInput,
} from '@/api/lead-interests/dto';
import { LeadInterestSelect } from '@/api/lead-interests/models';
import { Profession } from '@/api/professions/models';
import { AuthUser } from '@/shared/auth/models';
import { BaseQuery } from '@/shared/queries/base';
import { QueryOptions } from '@/shared/types';
import {
  Currency,
  EntityInterestStatus,
  TransactionType,
} from '@prisma/client';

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
      this.filterByLeadCreatedBy(this.where.agency.connect);
    } else {
      this.filterByLeadCreatedBy(user.entity);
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

  filterByActive(): this {
    this.addCondition({ status: EntityInterestStatus.IN_PROGRESS });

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

  filterByMinBudgetLessThanOrEqualTo(price: number): this {
    this.addCondition({ minBudget: { lte: price } });

    return this;
  }

  filterByMaxBudgetGreaterThanOrEqualTo(price: number): this {
    this.addCondition({ maxBudget: { gte: price } });

    return this;
  }

  filterByLeadCreatedBy(where: EntityWhereUniqueInput): this {
    this.addNestedCondition('entity', 'createdBy', { uuid: where.uuid });

    return this;
  }

  filterByCity(where: CityWhereUniqueInput): this {
    this.addNestedCondition('cities', 'some', { city: { uuid: where.uuid } });

    return this;
  }
}
