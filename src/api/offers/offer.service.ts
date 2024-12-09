import { ForbiddenException, Injectable } from '@nestjs/common';
import { OfferStatus } from '@prisma/client';
import { AuthUser } from 'src/shared/auth/models';
import { PrismaService } from 'src/shared/modules';
import { PrismaTransactionClient } from 'src/shared/types';
import { TransactionWhereUniqueInput } from '../transactions/dto';
import { TransactionService } from '../transactions/transaction.service';
import {
  OfferCreateInput,
  OfferUpdateInput,
  OfferWhereUniqueInput,
} from './dto';
import { Offer, OfferSelect } from './models';
import { OfferQuery } from './offer.query';

@Injectable()
export class OfferService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly transactionService: TransactionService,
  ) {}

  public async create(
    data: OfferCreateInput,
    { select }: OfferSelect,
    user: AuthUser,
  ): Promise<Offer> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensureOfferIsCreatable(prisma, data.transaction.connect, user);
      await this.markLatestActiveOfferAsRejected(
        prisma,
        data.transaction.connect,
        user,
      );

      const response = await prisma.offer.create({
        data,
        select,
      });

      return response;
    });
  }

  public async update(
    data: OfferUpdateInput,
    where: OfferWhereUniqueInput,
    { select }: OfferSelect,
    user: AuthUser,
  ): Promise<Offer> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensureOfferIsUpdatable(
        prisma,
        where,
        data.transaction.connect,
        user,
      );

      const response = await prisma.offer.update({
        where,
        data,
        select,
      });

      return response;
    });
  }

  private async ensureOfferIsCreatable(
    prisma: PrismaTransactionClient,
    transaction: TransactionWhereUniqueInput,
    user: AuthUser,
  ): Promise<void> {
    await this.transactionService.ensureTransactionIsUpdatable(
      prisma,
      transaction,
      user,
    );

    const latestOffer = await this.getLatestOffer(prisma, transaction, user);

    if (latestOffer.status === OfferStatus.ACCEPTED) {
      throw new ForbiddenException('Cannot create an offer after acceptance');
    }
  }

  private async ensureOfferIsUpdatable(
    prisma: PrismaTransactionClient,
    offerWhere: OfferWhereUniqueInput,
    transactionWhere: TransactionWhereUniqueInput,
    user: AuthUser,
  ): Promise<void> {
    await this.transactionService.ensureTransactionIsUpdatable(
      prisma,
      transactionWhere,
      user,
    );

    const latestOffer = await this.getLatestOffer(
      prisma,
      transactionWhere,
      user,
    );

    if (latestOffer.uuid !== offerWhere.uuid) {
      throw new ForbiddenException(
        'Cannot update an offer that is not the latest',
      );
    }

    if (latestOffer.status !== OfferStatus.IN_PROGRESS) {
      throw new ForbiddenException('Cannot update an offer that is not active');
    }
  }

  private async markLatestActiveOfferAsRejected(
    prisma: PrismaTransactionClient,
    transactionWhere: TransactionWhereUniqueInput,
    user: AuthUser,
  ): Promise<void> {
    const query = new OfferQuery(
      ['uuid'],
      { transaction: { uuid: transactionWhere.uuid } },
      user,
    );
    query.filterByActive().sortByLatest();

    const latestActiveOffer = await prisma.offer.findFirst(query.build());

    if (latestActiveOffer) {
      await prisma.offer.update({
        where: { uuid: latestActiveOffer.uuid },
        data: { status: OfferStatus.REJECTED },
      });
    }
  }

  private async getLatestOffer(
    prisma: PrismaTransactionClient,
    transactionWhere: TransactionWhereUniqueInput,
    user: AuthUser,
  ): Promise<Offer> {
    const query = new OfferQuery(
      ['uuid', 'status'],
      { transaction: { uuid: transactionWhere.uuid } },
      user,
    );
    query.sortByLatest();

    return prisma.offer.findFirst(query.build());
  }
}
