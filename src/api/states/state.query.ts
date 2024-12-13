import {
  StateOrderByInput,
  StateWhereInput,
  StateWhereUniqueInput,
} from '@/api/states/dto';
import { StateSelect } from '@/api/states/models';
import { AuthUser } from '@/shared/auth/models';
import { BaseQuery } from '@/shared/queries/base';
import { QueryOptions } from '@/shared/types';

export class StateQuery extends BaseQuery<
  StateSelect['select'],
  StateWhereInput,
  StateWhereUniqueInput,
  StateOrderByInput
> {
  constructor(
    select: StateSelect['select'] | (keyof StateSelect['select'])[],
    where: StateWhereInput,
    user: AuthUser,
    options?: QueryOptions<StateOrderByInput, StateWhereUniqueInput>,
  ) {
    super(select, where, user, options);

    this.filterByNonDeleted();
  }
}
