import { AuthUser } from 'src/shared/auth/models';
import { BaseQuery } from 'src/shared/queries/base';
import { QueryOptions } from 'src/shared/types';
import {
  StateOrderByInput,
  StateWhereInput,
  StateWhereUniqueInput,
} from './dto';
import { StateSelect } from './models';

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
