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

  private filterByLeadCreatedBy(uuid: string): this {
    this.addCondition({ entity: { createdBy: { uuid } } });

    return this;
  }
}
