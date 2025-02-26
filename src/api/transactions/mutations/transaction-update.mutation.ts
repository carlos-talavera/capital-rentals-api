import type { OfferSelect } from '@/api/offers/models';
import { OfferQuery } from '@/api/offers/offer.query';
import type {
  TransactionCreateInput,
  TransactionUpdateInput,
  TransactionWhereUniqueInput,
} from '@/api/transactions/dto';
import type { AuthUser } from '@/shared/auth/models';
import { BaseMutation } from '@/shared/mutations/base';
import type { PrismaTransactionClient } from '@/shared/types';
import { OfferStatus, TransactionStatus, type Prisma } from '@prisma/client';
import { isEmpty } from 'lodash';

export class TransactionUpdateMutation extends BaseMutation<
  Prisma.TransactionUpdateInput,
  OfferSelect['select']
> {
  constructor(
    prisma: PrismaTransactionClient,
    data: Omit<TransactionUpdateInput, 'expireAt' | 'property' | 'price'>,
    select?: OfferSelect['select'],
    user?: AuthUser,
  ) {
    super(prisma, data, select, user);
  }

  public setExpireAt(expireAt: string): this {
    if (!expireAt) {
      return this;
    }

    return this.merge({
      expireAt: new Date(expireAt),
    });
  }

  public async setCanceledOffers(
    where: TransactionWhereUniqueInput,
  ): Promise<this> {
    if (this.data.status !== TransactionStatus.CANCELED) {
      return this;
    }

    const activeOffersQuery = new OfferQuery(
      ['uuid'],
      { transaction: { uuid: where.uuid } },
      this.user,
    );

    activeOffersQuery.filterByActive();

    const activeOffers = await this.prisma.offer.findMany(
      activeOffersQuery.build(),
    );

    return this.merge({
      offers: {
        updateMany: {
          where: {
            uuid: {
              in: activeOffers.map((offer) => offer.uuid),
            },
          },
          data: {
            status: OfferStatus.CANCELED,
          },
        },
      },
    });
  }

  public async setPrice(
    price: TransactionCreateInput['price'],
    where: TransactionWhereUniqueInput,
  ): Promise<this> {
    if (isEmpty(price)) {
      return this;
    }

    const ownerOfferQuery = new OfferQuery(
      ['uuid'],
      {
        transaction: { uuid: where.uuid },
      },
      this.user,
    );

    ownerOfferQuery.selectEntity(['uuid']).filterByPropertyOwnerType();

    const ownerOffer = await this.prisma.offer.findFirst(
      ownerOfferQuery.build(),
    );

    return this.merge({
      offers: {
        create: {
          ...price,
          entity: {
            connect: {
              uuid: ownerOffer.entity.uuid,
            },
          },
        },
      },
    });
  }
}
