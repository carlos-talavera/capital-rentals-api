import { City } from '@/api/cities/models';
import { EntityWhereUniqueInput } from '@/api/entities/dto';
import { OfferWhereUniqueInput } from '@/api/offers/dto';
import { Offer } from '@/api/offers/models';
import { PropertyDetail } from '@/api/property-details/models';
import {
  TransactionOrderByInput,
  TransactionWhereInput,
  TransactionWhereUniqueInput,
} from '@/api/transactions/dto';
import { TransactionSelect } from '@/api/transactions/models';
import { AuthUser } from '@/shared/auth/models';
import { BaseQuery } from '@/shared/queries/base';
import { QueryOptions } from '@/shared/types';
import { TransactionStatus } from '@prisma/client';

export class TransactionQuery extends BaseQuery<
  TransactionSelect['select'],
  TransactionWhereInput,
  TransactionWhereUniqueInput,
  TransactionOrderByInput
> {
  constructor(
    select: TransactionSelect['select'] | (keyof TransactionSelect['select'])[],
    where: TransactionWhereInput,
    user: AuthUser,
    options?: QueryOptions<
      TransactionOrderByInput,
      TransactionWhereUniqueInput
    >,
  ) {
    super(select, where, user, options);

    this.filterByNonDeleted();
    this.filterByParticipantAccess(user.entity);

    if (this.select.participants) {
      this.filterByNonDeletedParticipants();
    }
  }

  selectOffers(fields: (keyof Offer)[]): this {
    this.buildDeepSelect('offers', fields);

    return this;
  }

  selectPropertyCity(fields: (keyof City)[]): this {
    this.buildDeepSelect('property.city', fields);

    return this;
  }

  selectPropertyDetails(fields: (keyof PropertyDetail)[]): this {
    this.buildDeepSelect('property.details', fields);

    return this;
  }

  filterByActive(): this {
    this.addCondition({ status: TransactionStatus.IN_PROGRESS });

    return this;
  }

  filterByReserved(): this {
    this.addCondition({ status: TransactionStatus.RESERVED });

    return this;
  }

  filterByOffer(where: OfferWhereUniqueInput): this {
    this.addNestedCondition('offers', 'some', {
      uuid: where.uuid,
      transaction: { uuid: this.where.uuid },
    });

    return this;
  }

  private filterByParticipantAccess(where: EntityWhereUniqueInput): this {
    this.addNestedCondition('participants', 'some', {
      entity: { uuid: where.uuid },
      transaction: { uuid: this.where.uuid },
    });

    return this;
  }

  private filterByNonDeletedParticipants(): this {
    this.addNestedCondition('participants', 'every', {
      deletedAt: null,
      transaction: { uuid: this.where.uuid },
    });

    return this;
  }
}
