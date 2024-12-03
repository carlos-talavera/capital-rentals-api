import { AuthUser } from 'src/shared/auth/models';
import { BaseQuery } from 'src/shared/queries/base';
import { QueryOptions } from 'src/shared/types';
import { CityOrderByInput, CityWhereInput, CityWhereUniqueInput } from './dto';
import { CitySelect } from './models';

export class CityQuery extends BaseQuery<
  CitySelect['select'],
  CityWhereInput,
  CityWhereUniqueInput,
  CityOrderByInput
> {
  constructor(
    select: CitySelect['select'] | (keyof CitySelect['select'])[],
    where: CityWhereInput,
    user: AuthUser,
    options?: QueryOptions<CityOrderByInput, CityWhereUniqueInput>,
  ) {
    super(select, where, user, options);

    this.filterByNonDeleted();
  }
}
