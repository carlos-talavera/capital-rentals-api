import { EntityType } from '@prisma/client';
import { AuthUser } from 'src/shared/auth/models';
import { BaseQuery } from 'src/shared/queries/base';
import { QueryOptions } from 'src/shared/types';
import { OrderByArg } from 'src/shared/utils';
import { TransactionWhereUniqueInput } from '../transactions/dto';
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
    options?: QueryOptions<OfferOrderByInput, OfferWhereUniqueInput>,
  ) {
    super(select, where, user, options);

    this.filterByNonDeleted();
    this.filterByTransaction(where.transaction);
  }

  filterByPropertyOwnerType(): this {
    this.addCondition({ ...this.where, entity: { type: EntityType.OWNER } });

    return this;
  }

  sortByLatest(): this {
    this.addOrderBy('createdAt', OrderByArg.DESC);

    return this;
  }

  private filterByTransaction(where: TransactionWhereUniqueInput): this {
    this.addCondition({ transaction: where });

    return this;
  }
}
