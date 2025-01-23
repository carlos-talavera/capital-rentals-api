import type { CityWhereUniqueInput } from '@/api/cities/dto';
import type { EntityWhereUniqueInput } from '@/api/entities/dto';
import type { Entity } from '@/api/entities/models';
import type {
  LeadInterestOrderByInput,
  LeadInterestWhereInput,
  LeadInterestWhereUniqueInput,
} from '@/api/lead-interests/dto';
import type { LeadInterestSelect } from '@/api/lead-interests/models';
import type { Profession } from '@/api/professions/models';
import type { PropertyDetail } from '@/api/property-details/models';
import type { AuthUser } from '@/shared/auth/models';
import { BaseQuery } from '@/shared/queries/base';
import type { QueryOptions } from '@/shared/types';
import type { Currency, TransactionType } from '@prisma/client';
import { EntityInterestStatus } from '@prisma/client';

export class LeadInterestQuery extends BaseQuery<
  LeadInterestSelect['select'],
  LeadInterestWhereInput,
  LeadInterestWhereUniqueInput,
  LeadInterestOrderByInput[]
> {
  constructor(
    select:
      | LeadInterestSelect['select']
      | (keyof LeadInterestSelect['select'])[],
    where: LeadInterestWhereInput,
    user: AuthUser,
    options?: QueryOptions<
      LeadInterestOrderByInput[],
      LeadInterestWhereUniqueInput
    >,
  ) {
    super(select, where, user, options);

    if (options?.bypassDefaultFilters) {
      return;
    }

    this.filterByNonDeleted();

    if (user.agency) {
      this.filterByLeadCreatedBy(user.agency.connect);
    } else {
      this.filterByLeadCreatedBy(user.entity);
    }
  }

  public selectLead(fields: (keyof Entity)[]): this {
    this.buildDeepSelect('entity', fields);

    return this;
  }

  public selectDetails(fields: (keyof PropertyDetail)[]): this {
    this.buildDeepSelect('interestDetails', fields);

    return this;
  }

  public selectLeadProfession(fields: (keyof Profession)[]): this {
    this.buildDeepSelect('entity.profession', fields);

    return this;
  }

  public filterByActive(): this {
    this.addCondition({ status: EntityInterestStatus.IN_PROGRESS });

    return this;
  }

  public filterByBudgetCurrency(budgetCurrency: Currency): this {
    this.addCondition({ budgetCurrency });

    return this;
  }

  public filterByDeal(deal: TransactionType): this {
    this.addCondition({ deal });

    return this;
  }

  public filterByMinBudgetLessThanOrEqualTo(price: number): this {
    this.addCondition({ minBudget: { lte: price } });

    return this;
  }

  public filterByMaxBudgetGreaterThanOrEqualTo(price: number): this {
    this.addCondition({ maxBudget: { gte: price } });

    return this;
  }

  public filterByLeadCreatedBy(where: EntityWhereUniqueInput): this {
    this.addNestedCondition('entity', 'createdBy', { uuid: where.uuid });

    return this;
  }

  public filterByCity(where: CityWhereUniqueInput): this {
    this.addNestedCondition('cities', 'some', { city: { uuid: where.uuid } });

    return this;
  }
}
