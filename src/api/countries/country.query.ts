import type {
  CountryOrderByInput,
  CountryWhereInput,
  CountryWhereUniqueInput,
} from '@/api/countries/dto';
import type { CountrySelect } from '@/api/countries/models';
import type { AuthUser } from '@/shared/auth/models';
import { BaseQuery } from '@/shared/queries/base';
import type { QueryOptions } from '@/shared/types';

export class CountryQuery extends BaseQuery<
  CountrySelect['select'],
  CountryWhereInput,
  CountryWhereUniqueInput,
  CountryOrderByInput[]
> {
  constructor(
    select: CountrySelect['select'] | (keyof CountrySelect['select'])[],
    where: CountryWhereInput,
    user: AuthUser,
    options?: QueryOptions<CountryOrderByInput[], CountryWhereUniqueInput>,
  ) {
    super(select, where, user, options);

    this.filterByNonDeleted();
  }
}
