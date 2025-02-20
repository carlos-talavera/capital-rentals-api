import type { EntityWhereUniqueInput } from '@/api/entities/dto';
import type { Entity } from '@/api/entities/models';
import type {
  OfferOrderByInput,
  OfferWhereInput,
  OfferWhereUniqueInput,
} from '@/api/offers/dto';
import type { OfferSelect } from '@/api/offers/models';
import type { TransactionWhereUniqueInput } from '@/api/transactions/dto';
import type { AuthUser } from '@/shared/auth/models';
import { BaseQuery } from '@/shared/queries/base';
import type { QueryOptions } from '@/shared/types';
import { EntityType, OfferStatus } from '@prisma/client';

export class OfferQuery extends BaseQuery<
  OfferSelect['select'],
  OfferWhereInput,
  OfferWhereUniqueInput,
  OfferOrderByInput[]
> {
  constructor(
    select: OfferSelect['select'] | (keyof OfferSelect['select'])[],
    where: OfferWhereInput,
    user: AuthUser,
    options?: QueryOptions<OfferOrderByInput[], OfferWhereUniqueInput>,
  ) {
    super(select, where, user, options);

    this.filterByNonDeleted();

    if (where.transaction) {
      this.filterByTransaction(where.transaction);
    }
  }

  public selectEntity(fields: (keyof Entity)[]): this {
    this.buildDeepSelect('entity', fields);

    return this;
  }

  public selectEntityCreatedBy(fields: (keyof Entity)[]): this {
    this.buildDeepSelect('entity.createdBy', fields);

    return this;
  }

  public filterByActive(): this {
    this.addCondition({ status: OfferStatus.IN_PROGRESS });

    return this;
  }

  public filterByLeadType(): this {
    this.addCondition({ entity: { type: EntityType.LEAD } });

    return this;
  }

  public filterByPropertyOwnerType(): this {
    this.addCondition({ entity: { type: EntityType.OWNER } });

    return this;
  }

  public filterByEntity(where: EntityWhereUniqueInput): this {
    this.addCondition({ entity: { uuid: where.uuid } });

    return this;
  }

  private filterByTransaction(where: TransactionWhereUniqueInput): this {
    this.addCondition({ transaction: where });

    return this;
  }
}
