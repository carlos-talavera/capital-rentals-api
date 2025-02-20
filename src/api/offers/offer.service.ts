import {
  OfferCreateInput,
  OffersArgs,
  OfferUpdateInput,
  OfferWhereUniqueInput,
} from '@/api/offers/dto';
import { Offer, OfferSelect } from '@/api/offers/models';
import { OfferQuery } from '@/api/offers/offer.query';
import { TransactionWhereUniqueInput } from '@/api/transactions/dto';
import { TransactionService } from '@/api/transactions/transaction.service';
import { AuthUser } from '@/shared/auth/models';
import { PrismaService } from '@/shared/modules';
import { PrismaTransactionClient } from '@/shared/types';
import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { OfferStatus, Prisma, TransactionStatus } from '@prisma/client';

@Injectable()
export class OfferService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly transactionService: TransactionService,
  ) {}

  public async findAll(
    { where, ...args }: OffersArgs,
    { select }: OfferSelect,
    user: AuthUser,
  ): Promise<Offer[]> {
    const query = new OfferQuery(select, where, user, args);

    return this.prismaService.offer.findMany(query.build());
  }

  public async create(
    data: OfferCreateInput,
    { select }: OfferSelect,
    user: AuthUser,
  ): Promise<Offer> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensureOfferIsCreatable(prisma, data.transaction.connect, user);

      const { override, ...createData } = data;

      if (override) {
        await this.cancelPreviousOffers(prisma, data, user);
      }

      const response = await prisma.offer.create({
        data: createData,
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

      if (data.status === OfferStatus.ACCEPTED) {
        await Promise.all([
          this.rejectActiveOffers(prisma, data.transaction.connect, user),
          this.acceptOwnerOffer(prisma, data.transaction.connect, user),
        ]);
      }

      const updateData = this.prepareUpdatePayload(data);

      const response = await prisma.offer.update({
        where,
        data: updateData,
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
    await this.transactionService.authorizeTransactionAccess(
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

  private async cancelPreviousOffers(
    prisma: PrismaTransactionClient,
    data: OfferCreateInput,
    user: AuthUser,
  ): Promise<void> {
    const query = new OfferQuery(
      ['uuid'],
      { transaction: { uuid: data.transaction.connect.uuid } },
      user,
    );
    query.filterByEntity(data.entity.connect);

    const previousOffers = await prisma.offer.findMany(query.build());

    if (previousOffers) {
      const uuids = previousOffers.map((previousOffer) => previousOffer.uuid);
      await prisma.offer.updateMany({
        where: {
          uuid: {
            in: uuids,
          },
        },
        data: {
          status: OfferStatus.CANCELED,
        },
      });
    }
  }

  private async rejectActiveOffers(
    prisma: PrismaTransactionClient,
    transaction: TransactionWhereUniqueInput,
    user: AuthUser,
  ): Promise<void> {
    const activeOffersQuery = new OfferQuery(
      ['uuid'],
      { transaction: { uuid: transaction.uuid } },
      user,
    );

    activeOffersQuery.filterByLeadType().filterByActive();

    const activeOffers = await prisma.offer.findMany(activeOffersQuery.build());

    if (activeOffers) {
      await prisma.offer.updateMany({
        where: {
          uuid: {
            in: activeOffers.map((activeOffer) => activeOffer.uuid),
          },
        },
        data: {
          status: OfferStatus.REJECTED,
        },
      });
    }
  }

  private async acceptOwnerOffer(
    prisma: PrismaTransactionClient,
    transaction: TransactionWhereUniqueInput,
    user: AuthUser,
  ): Promise<void> {
    const ownerOfferQuery = new OfferQuery(
      ['uuid'],
      { transaction: { uuid: transaction.uuid } },
      user,
    );
    ownerOfferQuery.filterByPropertyOwnerType().filterByActive();

    const ownerOffer = await prisma.offer.findFirst(ownerOfferQuery.build());

    await prisma.offer.update({
      where: {
        uuid: ownerOffer.uuid,
      },
      data: {
        status: OfferStatus.ACCEPTED,
      },
    });
  }

  private async getLatestOffer(
    prisma: PrismaTransactionClient,
    transaction: TransactionWhereUniqueInput,
    user: AuthUser,
  ): Promise<Offer> {
    const query = new OfferQuery(
      ['uuid', 'status'],
      { transaction: { uuid: transaction.uuid } },
      user,
    );
    query.sortByLatest();

    return prisma.offer.findFirst(query.build());
  }

  private prepareUpdatePayload(
    data: OfferUpdateInput,
  ): Prisma.OfferUpdateInput {
    const updateData: Prisma.OfferUpdateInput = data;

    if (updateData.status === OfferStatus.ACCEPTED) {
      updateData.transaction = {
        update: {
          status: TransactionStatus.RESERVED,
        },
      };
    }

    return updateData;
  }
}
