import { AuthUser } from 'src/shared/auth/models';
import { BaseQuery } from 'src/shared/queries/base';
import { QueryOptions } from 'src/shared/types';
import { UserOrderByInput, UserWhereInput, UserWhereUniqueInput } from './dto';
import { UserSelect } from './models';

export class UserQuery extends BaseQuery<
  UserSelect['select'],
  UserWhereInput,
  UserWhereUniqueInput,
  UserOrderByInput
> {
  constructor(
    select: UserSelect['select'] | (keyof UserSelect['select'])[],
    where: UserWhereInput,
    user: AuthUser,
    options?: QueryOptions<UserOrderByInput, UserWhereUniqueInput>,
  ) {
    super(select, where, user, options);

    this.filterByNonDeleted();
  }
}
