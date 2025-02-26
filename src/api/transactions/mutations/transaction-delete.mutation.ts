import type { OfferSelect } from '@/api/offers/models';
import type { AuthUser } from '@/shared/auth/models';
import { BaseMutation } from '@/shared/mutations/base';
import type { PrismaTransactionClient } from '@/shared/types';
import { type Prisma } from '@prisma/client';

export class TransactionDeleteMutation extends BaseMutation<
  Prisma.TransactionUpdateInput,
  OfferSelect['select']
> {
  constructor(
    prisma: PrismaTransactionClient,
    data: { deletedAt: Date },
    select?: OfferSelect['select'],
    user?: AuthUser,
  ) {
    super(prisma, data, select, user);
  }

  public setOffers(): this {
    return this.merge({
      offers: {
        updateMany: {
          where: {},
          data: {
            deletedAt: this.data.deletedAt,
          },
        },
      },
    });
  }

  public setParticipants(): this {
    return this.merge({
      participants: {
        updateMany: {
          where: {},
          data: {
            deletedAt: this.data.deletedAt,
          },
        },
      },
    });
  }
}
