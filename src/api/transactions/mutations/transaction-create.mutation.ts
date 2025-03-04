import type { PropertyOwnerWhereUniqueInput } from '@/api/property-owners/dto';
import type { TransactionCreateInput } from '@/api/transactions/dto';
import type { TransactionSelect } from '@/api/transactions/models';
import type { AuthUser } from '@/shared/auth/models';
import { BaseMutation } from '@/shared/mutations/base';
import type { PrismaTransactionClient } from '@/shared/types';
import {
  ParticipantAccessLevel,
  ParticipantStatus,
  TransactionStatus,
  type Prisma,
} from '@prisma/client';

export class TransactionCreateMutation extends BaseMutation<
  Prisma.TransactionCreateInput,
  TransactionSelect['select']
> {
  constructor(
    prisma: PrismaTransactionClient,
    data: Omit<
      TransactionCreateInput,
      'expireDate' | 'publishDate' | 'property' | 'price'
    >,
    select?: TransactionSelect['select'],
    user?: AuthUser,
  ) {
    super(prisma, data, select, user);
  }

  public setInProgressStatus(): this {
    return this.merge({
      status: TransactionStatus.IN_PROGRESS,
    });
  }

  public setExpireDate(expireDate: string | Date): this {
    return this.merge({
      expireDate:
        expireDate instanceof Date ? expireDate : new Date(expireDate),
    });
  }

  public setPublishDate(publishDate: string | Date): this {
    return this.merge({
      publishDate:
        publishDate instanceof Date ? publishDate : new Date(publishDate),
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
