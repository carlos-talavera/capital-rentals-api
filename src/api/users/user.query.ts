import type {
  UserOrderByInput,
  UserWhereInput,
  UserWhereUniqueInput,
} from '@/api/users/dto';
import type { UserSelect } from '@/api/users/models';
import type { AuthUser } from '@/shared/auth/models';
import { BaseQuery } from '@/shared/queries/base';
import type { QueryOptions } from '@/shared/types';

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
