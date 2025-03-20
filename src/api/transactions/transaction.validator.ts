import { PropertyWhereUniqueInput } from '@/api/properties/dto';
import { TransactionWhereUniqueInput } from '@/api/transactions/dto';
import { TransactionQuery } from '@/api/transactions/transaction.query';
import { AuthUser } from '@/shared/auth/models';
import { PrismaTransactionClient } from '@/shared/types';
import { ForbiddenException, Injectable } from '@nestjs/common';

@Injectable()
export class TransactionValidator {
  public async authorizeAccess(
    prisma: PrismaTransactionClient,
    where: TransactionWhereUniqueInput,
    user: AuthUser,
  ): Promise<void> {
    const query = new TransactionQuery(['uuid'], where, user);

    query.or([
      (q) => q.filterByDraft(),
      (q) => q.filterByActive(),
      (q) => q.filterByExpired(),
    ]);

    const transaction = await prisma.transaction.findFirst(query.build());

    if (!transaction) {
      throw new ForbiddenException(
        'You do not have access to this transaction.',
      );
    }
  }

  public async ensureIsCreatable(
    prisma: PrismaTransactionClient,
    property: PropertyWhereUniqueInput,
    user: AuthUser,
  ): Promise<void> {
    const query = new TransactionQuery(['uuid'], { property }, user);

    query.or([(q) => q.filterByDraft(), (q) => q.filterByActive()]);

    const transaction = await prisma.transaction.findFirst(query.build());

    if (transaction) {
      throw new ForbiddenException(
        'You cannot create a transaction for a property that already has an active transaction.',
      );
    }
  }

  public async ensureIsUpdatable(
    prisma: PrismaTransactionClient,
    where: TransactionWhereUniqueInput,
    user: AuthUser,
  ): Promise<void> {
    await this.authorizeAccess(prisma, where, user);
    await this.validateCreator(prisma, where, user);
  }

  public async validateCreator(
    prisma: PrismaTransactionClient,
    where: TransactionWhereUniqueInput,
    user: AuthUser,
  ): Promise<void> {
    const propertyOwnerExists = await prisma.transaction.findFirst({
      where: {
        uuid: where.uuid,
        property: {
          owner: {
            isNot: null,
          },
        },
      },
    });

    if (!propertyOwnerExists) return;

    const transactionCreatorQuery = new TransactionQuery(
      ['uuid'],
      {
        uuid: where.uuid,
      },
      user,
    );

    transactionCreatorQuery.filterByPropertyOwnerCreator({
      uuid: user.entity.uuid,
    });

    const transactionCreator = await prisma.transaction.findFirst(
      transactionCreatorQuery.build(),
    );

    if (!transactionCreator) {
      throw new ForbiddenException(
        'You do not have access to close or cancel this transaction.',
      );
    }
  }
}
