import {
  CountryOrderByInput,
  CountryWhereInput,
  CountryWhereUniqueInput,
} from '@/api/countries/dto';
import { CountrySelect } from '@/api/countries/models';
import { AuthUser } from '@/shared/auth/models';
import { BaseQuery } from '@/shared/queries/base';
import { QueryOptions } from '@/shared/types';

export class CountryQuery extends BaseQuery<
  CountrySelect['select'],
  CountryWhereInput,
  CountryWhereUniqueInput,
  CountryOrderByInput
> {
  constructor(
    select: CountrySelect['select'] | (keyof CountrySelect['select'])[],
    where: CountryWhereInput,
    user: AuthUser,
    options?: QueryOptions<CountryOrderByInput, CountryWhereUniqueInput>,
  ) {
    super(select, where, user, options);

    this.filterByNonDeleted();
  }
}
