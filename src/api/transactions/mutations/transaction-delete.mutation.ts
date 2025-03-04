import type { TransactionSelect } from '@/api/transactions/models';
import type { AuthUser } from '@/shared/auth/models';
import { BaseMutation } from '@/shared/mutations/base';
import type { PrismaTransactionClient } from '@/shared/types';
import { type Prisma } from '@prisma/client';

export class TransactionDeleteMutation extends BaseMutation<
  Prisma.TransactionUpdateInput,
  TransactionSelect['select']
> {
  constructor(
    prisma: PrismaTransactionClient,
    data: { deletedAt: Date },
    select?: TransactionSelect['select'],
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
