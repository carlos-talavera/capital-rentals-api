import type { City } from '@/api/cities/models';
import type { EntityWhereUniqueInput } from '@/api/entities/dto';
import type { OfferWhereUniqueInput } from '@/api/offers/dto';
import type { Offer } from '@/api/offers/models';
import type { PropertyDetail } from '@/api/property-details/models';
import { PropertyOwner } from '@/api/property-owners/models';
import type {
  TransactionOrderByInput,
  TransactionWhereInput,
  TransactionWhereUniqueInput,
} from '@/api/transactions/dto';
import type { TransactionSelect } from '@/api/transactions/models';
import type { AuthUser } from '@/shared/auth/models';
import { BaseQuery } from '@/shared/queries/base';
import type { QueryOptions } from '@/shared/types';
import { ParticipantStatus, TransactionStatus } from '@prisma/client';

export class TransactionQuery extends BaseQuery<
  TransactionSelect['select'],
  TransactionWhereInput,
  TransactionWhereUniqueInput,
  TransactionOrderByInput[]
> {
  constructor(
    select: TransactionSelect['select'] | (keyof TransactionSelect['select'])[],
    where: TransactionWhereInput,
    user: AuthUser,
    options?: QueryOptions<
      TransactionOrderByInput[],
      TransactionWhereUniqueInput
    >,
  ) {
    super(select, where, user, options);

    this.filterByNonDeleted();
    this.filterByParticipantAccess(user.entity);

    if (this.select.participants) {
      this.selectNonDeletedParticipants();
    }

    if (this.select.offers) {
      this.selectNonDeletedOffers();
    }

    if (this.select.property?.select?.media) {
      this.selectNonDeletedPropertyMedia();
    }
  }

  public selectOffers(fields: (keyof Offer)[]): this {
    this.buildDeepSelect('offers', fields);

    return this;
  }

  public selectPropertyOwner(fields: (keyof PropertyOwner)[]): this {
    this.buildDeepSelect('property.owner', fields);

    return this;
  }

  public selectPropertyCity(fields: (keyof City)[]): this {
    this.buildDeepSelect('property.details.address.city', fields);

    return this;
  }

  public selectPropertyDetails(fields: (keyof PropertyDetail)[]): this {
    this.buildDeepSelect('property.details', fields);

    return this;
  }

  public filterByDraft(): this {
    this.addCondition({ status: TransactionStatus.DRAFT });

    return this;
  }

  public filterByActive(): this {
    this.addCondition({ status: TransactionStatus.IN_PROGRESS });

    return this;
  }

  public filterByReserved(): this {
    this.addCondition({ status: TransactionStatus.RESERVED });

    return this;
  }

  public filterByExpired(): this {
    this.addCondition({ expireDate: { lte: new Date() } });

    return this;
  }

  public filterByOffer(where: OfferWhereUniqueInput): this {
    this.addNestedCondition('offers', 'some', {
      uuid: where.uuid,
      transaction: { uuid: this.where.uuid as string },
    });

    return this;
  }

  public filterByPropertyOwnerCreator(where: EntityWhereUniqueInput): this {
    this.addNestedCondition('property', 'owner', {
      createdBy: { uuid: where.uuid },
    });

    return this;
  }

  private filterByParticipantAccess(where: EntityWhereUniqueInput): this {
    this.addNestedCondition('participants', 'some', {
      entity: { uuid: where.uuid },
      status: ParticipantStatus.ACCEPTED,
      transaction: { uuid: this.where.uuid as string },
    });

    return this;
  }

  private selectNonDeletedPropertyMedia(): this {
    this.select.property.select.media.where = {
      deletedAt: null,
    };

    return this;
  }

  private selectNonDeletedParticipants(): this {
    this.select.participants.where = {
      deletedAt: null,
    };

    return this;
  }

  private selectNonDeletedOffers(): this {
    this.select.offers.where = {
      deletedAt: null,
      transaction: { uuid: this.where.uuid as string },
    };

    return this;
  }
}
