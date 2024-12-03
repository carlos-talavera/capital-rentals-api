import { AuthUser } from 'src/shared/auth/models';
import { BaseQuery } from 'src/shared/queries/base';
import { QueryOptions } from 'src/shared/types';
import {
  CountryOrderByInput,
  CountryWhereInput,
  CountryWhereUniqueInput,
} from './dto';
import { CountrySelect } from './models';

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
