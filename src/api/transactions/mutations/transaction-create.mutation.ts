import type { OfferSelect } from '@/api/offers/models';
import type { PropertyOwnerWhereUniqueInput } from '@/api/property-owners/dto';
import type { TransactionCreateInput } from '@/api/transactions/dto';
import type { AuthUser } from '@/shared/auth/models';
import { BaseMutation } from '@/shared/mutations/base';
import type { PrismaTransactionClient } from '@/shared/types';
import {
  ParticipantAccessLevel,
  ParticipantStatus,
  type Prisma,
} from '@prisma/client';

export class TransactionCreateMutation extends BaseMutation<
  Prisma.TransactionCreateInput,
  OfferSelect['select']
> {
  constructor(
    prisma: PrismaTransactionClient,
    data: Omit<TransactionCreateInput, 'expireAt' | 'property' | 'price'>,
    select?: OfferSelect['select'],
    user?: AuthUser,
  ) {
    super(prisma, data, select, user);
  }

  public setExpireAt(expireAt: string): this {
    return this.merge({
      expireAt: new Date(expireAt),
    });
  }

  public setProperty(property: TransactionCreateInput['property']): this {
    return this.merge({
      property,
    });
  }

  public setPrice(
    price: TransactionCreateInput['price'],
    propertyOwner: PropertyOwnerWhereUniqueInput,
  ): this {
    return this.merge({
      offers: {
        create: {
          ...price,
          entity: {
            connect: {
              uuid: propertyOwner.uuid,
            },
          },
        },
      },
    });
  }

  public setParticipants(): this {
    return this.merge({
      participants: {
        create: {
          entity: {
            connect: {
              uuid: this.user.entity.uuid,
            },
          },
          accessLevel: ParticipantAccessLevel.FULL,
          feePercentage: 100,
          status: ParticipantStatus.ACCEPTED,
        },
      },
    });
  }
}
