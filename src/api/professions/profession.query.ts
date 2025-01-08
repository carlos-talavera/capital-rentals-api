import type {
  ProfessionOrderByInput,
  ProfessionWhereInput,
  ProfessionWhereUniqueInput,
} from '@/api/professions/dto';
import type { ProfessionSelect } from '@/api/professions/models';
import type { AuthUser } from '@/shared/auth/models';
import { REALTOR_PROFESSION_NAME } from '@/shared/constants';
import { BaseQuery } from '@/shared/queries/base';
import type { QueryOptions } from '@/shared/types';

export class ProfessionQuery extends BaseQuery<
  ProfessionSelect['select'],
  ProfessionWhereInput,
  ProfessionWhereUniqueInput,
  ProfessionOrderByInput[]
> {
  constructor(
    select: ProfessionSelect['select'] | (keyof ProfessionSelect['select'])[],
    where: ProfessionWhereInput,
    user: AuthUser,
    options?: QueryOptions<
      ProfessionOrderByInput[],
      ProfessionWhereUniqueInput
    >,
  ) {
    super(select, where, user, options);

    this.filterByNonDeleted();
  }

  public filterByRealtorProfession(): this {
    this.addCondition({ name: REALTOR_PROFESSION_NAME });

    return this;
  }
}
