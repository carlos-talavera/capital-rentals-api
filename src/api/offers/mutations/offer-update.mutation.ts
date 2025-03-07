import type { OfferUpdateInput } from '@/api/offers/dto';
import type { OfferSelect } from '@/api/offers/models';
import { OfferQuery } from '@/api/offers/offer.query';
import type { AuthUser } from '@/shared/auth/models';
import { BaseMutation } from '@/shared/mutations/base';
import type { PrismaTransactionClient } from '@/shared/types';
import { OfferStatus, TransactionStatus, type Prisma } from '@prisma/client';
import { isEmpty } from 'lodash';

export class OfferUpdateMutation extends BaseMutation<
  Prisma.OfferUpdateInput,
  OfferSelect['select']
> {
  constructor(
    prisma: PrismaTransactionClient,
    data: OfferUpdateInput,
    select: OfferSelect['select'],
    user: AuthUser,
  ) {
    const activeDataSelect = !isEmpty(select)
      ? new OfferQuery(select, {}, user).build().select
      : undefined;
    super(prisma, data, activeDataSelect, user);

    if (this.data.status === OfferStatus.ACCEPTED) {
      this.merge({
        transaction: {
          update: {
            status: TransactionStatus.RESERVED,
          },
        },
      });
    }
  }
}
