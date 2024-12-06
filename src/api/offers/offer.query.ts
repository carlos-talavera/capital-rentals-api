import { AuthUser } from 'src/shared/auth/models';
import { BaseQuery } from 'src/shared/queries/base';
import { QueryOptions } from 'src/shared/types';
import { OrderByArg } from 'src/shared/utils';
import {
  OfferOrderByInput,
  OfferWhereInput,
  OfferWhereUniqueInput,
} from './dto';
import { OfferSelect } from './models';

export class OfferQuery extends BaseQuery<
  OfferSelect['select'],
  OfferWhereInput,
  OfferWhereUniqueInput,
  OfferOrderByInput
> {
  constructor(
    select: OfferSelect['select'] | (keyof OfferSelect['select'])[],
    where: OfferWhereInput,
    user: AuthUser,
    transactionUuid: string,
    options?: QueryOptions<OfferOrderByInput, OfferWhereUniqueInput>,
  ) {
    super(select, where, user, options);

    this.filterByNonDeleted();
    this.filterByTransaction(transactionUuid);
    this.filterByTransactionParticipantAccess(user.entity.uuid);
  }

  sortByCreatedAt(sortOrder: OrderByArg): this {
    this.addOrderBy('createdAt', sortOrder);

    return this;
  }

  private filterByTransaction(uuid: string): this {
    this.addCondition({ transaction: { uuid } });

    return this;
  }

  private filterByTransactionParticipantAccess(uuid: string): this {
    this.addNestedCondition('transaction', 'participants', {
      some: { entity: { uuid } },
    });

    return this;
  }
}
