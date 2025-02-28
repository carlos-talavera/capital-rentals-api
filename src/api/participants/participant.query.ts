import type { Entity } from '@/api/entities/models';
import type {
  ParticipantOrderByInput,
  ParticipantWhereInput,
  ParticipantWhereUniqueInput,
} from '@/api/participants/dto';
import type { ParticipantSelect } from '@/api/participants/models';
import type { TransactionWhereUniqueInput } from '@/api/transactions/dto';
import type { AuthUser } from '@/shared/auth/models';
import { BaseQuery } from '@/shared/queries/base';
import type { QueryOptions } from '@/shared/types';

export class ParticipantQuery extends BaseQuery<
  ParticipantSelect['select'],
  ParticipantWhereInput,
  ParticipantWhereUniqueInput,
  ParticipantOrderByInput[]
> {
  constructor(
    select: ParticipantSelect['select'] | (keyof ParticipantSelect['select'])[],
    where: ParticipantWhereInput,
    user: AuthUser,
    options?: QueryOptions<
      ParticipantOrderByInput[],
      ParticipantWhereUniqueInput
    >,
  ) {
    super(select, where, user, options);

    this.filterByNonDeleted();

    if (where.transaction?.uuid) {
      this.filterByTransaction(where.transaction);
    }
  }

  public selectEntity(fields: (keyof Entity)[]): this {
    this.buildDeepSelect('entity', fields);

    return this;
  }

  private filterByTransaction(where: TransactionWhereUniqueInput): this {
    this.addCondition({ transaction: where });

    return this;
  }
}
