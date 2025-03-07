import { OfferQuery } from '@/api/offers/offer.query';
import type {
  TransactionCreateInput,
  TransactionUpdateInput,
  TransactionWhereUniqueInput,
} from '@/api/transactions/dto';
import type { Transaction, TransactionSelect } from '@/api/transactions/models';
import { TransactionQuery } from '@/api/transactions/transaction.query';
import type { AuthUser } from '@/shared/auth/models';
import { BaseMutation } from '@/shared/mutations/base';
import type { PrismaTransactionClient } from '@/shared/types';
import { OfferStatus, TransactionStatus, type Prisma } from '@prisma/client';
import { isEmpty } from 'lodash';

export class TransactionUpdateMutation extends BaseMutation<
  Prisma.TransactionUpdateInput,
  TransactionSelect['select']
> {
  constructor(
    prisma: PrismaTransactionClient,
    data: Omit<TransactionUpdateInput, 'expireDate' | 'property' | 'price'>,
    select: TransactionSelect['select'],
    user: AuthUser,
  ) {
    const activeDataSelect = !isEmpty(select)
      ? new TransactionQuery(select, {}, user).build().select
      : undefined;
    super(prisma, data, activeDataSelect, user);
  }

  public setExpireDate(expireDate: string | Date): this {
    if (!expireDate) {
      return this;
    }

    return this.merge({
      expireDate:
        expireDate instanceof Date ? expireDate : new Date(expireDate),
    });
  }

  public setPublishDate(publishDate: string | Date): this {
    if (!publishDate) {
      return this;
    }

    return this.merge({
      publishDate:
        publishDate instanceof Date ? publishDate : new Date(publishDate),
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
      { transaction: { uuid: where.uuid } },
      this.user,
    );

    ownerOfferQuery.selectEntity(['uuid']).filterByPropertyOwnerType();

    const transactionQuery = new TransactionQuery(['status'], where, this.user);

    transactionQuery.selectPropertyOwner(['uuid']);

    const [ownerOffer, transaction] = await Promise.all([
      this.prisma.offer.findFirst(ownerOfferQuery.build()),
      this.prisma.transaction.findFirst(
        transactionQuery.build(),
      ) as Promise<Transaction>,
    ]);

    if (transaction.status === TransactionStatus.DRAFT) {
      const propertyOwner = ownerOffer?.entity || transaction.property.owner;

      if (!isEmpty(ownerOffer)) {
        return this.merge({
          offers: {
            update: {
              where: { uuid: ownerOffer.uuid },
              data: price,
            },
          },
        });
      }

      return this.merge({
        offers: {
          create: {
            ...price,
            entity: {
              connect: { uuid: propertyOwner.uuid },
            },
          },
        },
      });
    }

    return this.merge({
      offers: {
        create: {
          ...price,
          entity: {
            connect: { uuid: ownerOffer.entity.uuid },
          },
        },
      },
    });
  }
}
