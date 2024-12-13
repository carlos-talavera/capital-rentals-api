import {
  ParticipantOrderByInput,
  ParticipantWhereInput,
  ParticipantWhereUniqueInput,
} from '@/api/participants/dto';
import { ParticipantSelect } from '@/api/participants/models';
import { TransactionWhereUniqueInput } from '@/api/transactions/dto';
import { AuthUser } from '@/shared/auth/models';
import { BaseQuery } from '@/shared/queries/base';
import { QueryOptions } from '@/shared/types';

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
