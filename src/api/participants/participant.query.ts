import { AuthUser } from 'src/shared/auth/models';
import { BaseQuery } from 'src/shared/queries/base';
import { QueryOptions } from 'src/shared/types';
import { TransactionWhereUniqueInput } from '../transactions/dto';
import {
  ParticipantOrderByInput,
  ParticipantWhereInput,
  ParticipantWhereUniqueInput,
} from './dto';
import { ParticipantSelect } from './models';

export class ParticipantQuery extends BaseQuery<
  ParticipantSelect['select'],
  ParticipantWhereInput,
  ParticipantWhereUniqueInput,
  ParticipantOrderByInput
> {
  constructor(
    select: ParticipantSelect['select'] | (keyof ParticipantSelect['select'])[],
    where: ParticipantWhereInput,
    user: AuthUser,
    options?: QueryOptions<
      ParticipantOrderByInput,
      ParticipantWhereUniqueInput
    >,
  ) {
    super(select, where, user, options);

    this.filterByNonDeleted();
    this.filterByTransaction(where.transaction);
  }

  private filterByTransaction(where: TransactionWhereUniqueInput): this {
    this.addCondition({ transaction: where });

    return this;
  }
}
