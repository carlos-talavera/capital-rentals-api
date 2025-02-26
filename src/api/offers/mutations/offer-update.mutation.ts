import type { OfferUpdateInput } from '@/api/offers/dto';
import type { OfferSelect } from '@/api/offers/models';
import type { AuthUser } from '@/shared/auth/models';
import { BaseMutation } from '@/shared/mutations/base';
import type { PrismaTransactionClient } from '@/shared/types';
import { OfferStatus, TransactionStatus, type Prisma } from '@prisma/client';

export class OfferUpdateMutation extends BaseMutation<
  Prisma.OfferUpdateInput,
  OfferSelect['select']
> {
  constructor(
    prisma: PrismaTransactionClient,
    data: Omit<
      OfferUpdateInput,
      'moveInDate' | 'citiesToAdd' | 'citiesToRemove' | 'interestDetails'
    >,
    select?: OfferSelect['select'],
    user?: AuthUser,
  ) {
    super(prisma, data, select, user);

    if (this.data.status === OfferStatus.ACCEPTED) {
      this.data.transaction = {
        update: {
          status: TransactionStatus.RESERVED,
        },
      };
    }
  }
}
