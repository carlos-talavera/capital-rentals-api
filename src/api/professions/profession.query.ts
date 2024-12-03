import { AuthUser } from 'src/shared/auth/models';
import { BaseQuery } from 'src/shared/queries/base';
import { QueryOptions } from 'src/shared/types';
import {
  ProfessionOrderByInput,
  ProfessionWhereInput,
  ProfessionWhereUniqueInput,
} from './dto';
import { ProfessionSelect } from './models';

export class ProfessionQuery extends BaseQuery<
  ProfessionSelect['select'],
  ProfessionWhereInput,
  ProfessionWhereUniqueInput,
  ProfessionOrderByInput
> {
  constructor(
    select: ProfessionSelect['select'] | (keyof ProfessionSelect['select'])[],
    where: ProfessionWhereInput,
    user: AuthUser,
    options?: QueryOptions<ProfessionOrderByInput, ProfessionWhereUniqueInput>,
  ) {
    super(select, where, user, options);

    this.filterByNonDeleted();
  }
}
