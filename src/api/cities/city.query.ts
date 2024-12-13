import {
  CityOrderByInput,
  CityWhereInput,
  CityWhereUniqueInput,
} from '@/api/cities/dto';
import { CitySelect } from '@/api/cities/models';
import { AuthUser } from '@/shared/auth/models';
import { BaseQuery } from '@/shared/queries/base';
import { QueryOptions } from '@/shared/types';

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
