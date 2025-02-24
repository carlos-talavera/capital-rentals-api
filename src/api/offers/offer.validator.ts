import { OfferWhereUniqueInput } from '@/api/offers/dto';
import { Offer } from '@/api/offers/models';
import { OfferQuery } from '@/api/offers/offer.query';
import { TransactionWhereUniqueInput } from '@/api/transactions/dto';
import { TransactionService } from '@/api/transactions/transaction.service';
import { AuthUser } from '@/shared/auth/models';
import { PrismaTransactionClient } from '@/shared/types';
import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { OfferStatus } from '@prisma/client';

@Injectable()
export class OfferValidator {
  constructor(private readonly transactionService: TransactionService) {}

  public async ensureIsUpdatable(
    prisma: PrismaTransactionClient,
    offerWhere: OfferWhereUniqueInput,
    transactionWhere: TransactionWhereUniqueInput,
    user: AuthUser,
  ): Promise<void> {
    await this.transactionService.authorizeTransactionAccess(
      prisma,
      transactionWhere,
      user,
    );

    const query = new OfferQuery(
      ['status'],
      { uuid: offerWhere.uuid, transaction: { uuid: transactionWhere.uuid } },
      user,
    );

    query.selectEntityCreatedBy(['uuid']);

    const offer = (await prisma.offer.findFirst(query.build())) as Offer;

    if (
      !offer ||
      (offer.entity.createdBy.uuid !== user.entity.uuid &&
        offer.status === OfferStatus.CANCELED)
    ) {
      throw new NotFoundException('Offer not found');
    }

    if (offer.status !== OfferStatus.IN_PROGRESS) {
      throw new ForbiddenException('Cannot update an offer that is not active');
    }
  }
}
