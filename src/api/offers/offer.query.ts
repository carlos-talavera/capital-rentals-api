import { EntityType, OfferStatus } from '@prisma/client';
import { AuthUser } from 'src/shared/auth/models';
import { BaseQuery } from 'src/shared/queries/base';
import { QueryOptions } from 'src/shared/types';
import { EntityWhereUniqueInput } from '../entities/dto';
import { Entity } from '../entities/models';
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

  selectEntityCreatedBy(fields: (keyof Entity)[]): this {
    this.buildDeepSelect('entity.createdBy', fields);

    return this;
  }

  filterByActive(): this {
    this.addCondition({ ...this.where, status: OfferStatus.IN_PROGRESS });

    return this;
  }

  filterByPropertyOwnerType(): this {
    this.addCondition({ ...this.where, entity: { type: EntityType.OWNER } });

    return this;
  }

  filterByEntity(where: EntityWhereUniqueInput): this {
    this.addCondition({ ...this.where, entity: { uuid: where.uuid } });

    return this;
  }

  private filterByTransaction(where: TransactionWhereUniqueInput): this {
    this.addCondition({ transaction: where });

    return this;
  }
}
