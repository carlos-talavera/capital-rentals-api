import { OfferQuery } from '@/api/offers/offer.query';
import { PropertyWhereUniqueInput } from '@/api/properties/dto';
import { Property } from '@/api/properties/models';
import { PropertyQuery } from '@/api/properties/property.query';
import {
  TransactionArgs,
  TransactionCreateInput,
  TransactionsArgs,
  TransactionUpdateInput,
  TransactionWhereUniqueInput,
} from '@/api/transactions/dto';
import { Transaction, TransactionSelect } from '@/api/transactions/models';
import { TransactionQuery } from '@/api/transactions/transaction.query';
import { AuthUser } from '@/shared/auth/models';
import { Errors } from '@/shared/constants';
import { PrismaService } from '@/shared/modules';
import { PrismaTransactionClient } from '@/shared/types';
import { ForbiddenException, Injectable } from '@nestjs/common';
import {
  OfferStatus,
  ParticipantAccessLevel,
  ParticipantStatus,
  Prisma,
  TransactionStatus,
} from '@prisma/client';
import { GraphQLError } from 'graphql';

@Injectable()
export class TransactionService {
  constructor(private readonly prismaService: PrismaService) {}

  public async findOne(
    { where }: TransactionArgs,
    { select }: TransactionSelect,
    user: AuthUser,
  ): Promise<Transaction> {
    const query = new TransactionQuery(select, where, user);

    return this.prismaService.transaction.findFirst(query.build());
  }

  public async findAll(
    { where, ...args }: TransactionsArgs,
    { select }: TransactionSelect,
    user: AuthUser,
  ): Promise<Transaction[]> {
    const query = new TransactionQuery(select, where, user, args);

    return this.prismaService.transaction.findMany(query.build());
  }

  public async create(
    data: TransactionCreateInput,
    { select }: TransactionSelect,
    user: AuthUser,
  ): Promise<Transaction> {
    return this.prismaService.$transaction(async (prisma) => {
      const property = await this.findAccessibleProperty(
        prisma,
        data.property.connect,
        user,
      );

      if (!property) {
        throw new ForbiddenException(
          'Cannot create a transaction for a property that does not exist',
        );
      }

      await this.ensureTransactionIsCreatable(
        prisma,
        data.property.connect,
        user,
      );

      // TODO: create CRON Job to check if the transaction has expired, or create expireTransactions method
      const { price, expireAt, ...transactionData } = data;

      const response = await prisma.transaction.create({
        data: {
          ...transactionData,
          expireAt: new Date(expireAt),
          offers: {
            create: {
              ...price,
              entity: {
                connect: {
                  uuid: property.owner.uuid,
                },
              },
            },
          },
          participants: {
            create: {
              entity: {
                connect: {
                  uuid: user.entity.uuid,
                },
              },
              accessLevel: ParticipantAccessLevel.FULL,
              feePercentage: 100,
              status: ParticipantStatus.ACCEPTED,
            },
          },
        },
        select,
      });

      return response;
    });
  }

  public async update(
    data: TransactionUpdateInput,
    where: TransactionWhereUniqueInput,
    { select }: TransactionSelect,
    user: AuthUser,
  ): Promise<Transaction> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensureTransactionIsUpdatable(prisma, where, user, data);

      const updateData = await this.prepareUpdatePayload(
        prisma,
        data,
        where,
        user,
      );

      if (data.price) await this.cancelPreviousOwnerOffer(prisma, where, user);

      const response = await prisma.transaction.update({
        where,
        data: updateData,
        select,
      });

      return response;
    });
  }

  public async delete(
    where: TransactionWhereUniqueInput,
    { select }: TransactionSelect,
    user: AuthUser,
  ): Promise<Transaction> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensureTransactionIsDeletable(prisma, where, user);

      const deletedAt = new Date();

      const response = await prisma.transaction.update({
        where,
        data: {
          offers: {
            updateMany: {
              where: {},
              data: {
                deletedAt,
              },
            },
          },
          participants: {
            updateMany: {
              where: {},
              data: {
                deletedAt,
              },
            },
          },
          deletedAt,
        },
        select,
      });

      return response;
    });
  }

  public async authorizeTransactionAccess(
    prisma: PrismaTransactionClient,
    where: TransactionWhereUniqueInput,
    user: AuthUser,
  ): Promise<void> {
    const query = new TransactionQuery(
      ['uuid'],
      {
        uuid: where.uuid,
      },
      user,
    );
    query.or([
      (q) => q.filterByActive(),
      (q) => q.filterByReserved(),
      (q) => q.filterByExpired(),
    ]);

    const transaction = await prisma.transaction.findFirst(query.build());

    if (!transaction) {
      throw new ForbiddenException(
        'You do not have access to this transaction.',
      );
    }
  }

  private async findAccessibleProperty(
    prisma: PrismaTransactionClient,
    propertyWhere: PropertyWhereUniqueInput,
    user: AuthUser,
  ): Promise<Property> {
    const query = new PropertyQuery([], { uuid: propertyWhere.uuid }, user);

    query.selectOwner(['uuid']);

    return prisma.property.findFirst(query.build());
  }

  private async ensureTransactionIsCreatable(
    prisma: PrismaTransactionClient,
    property: PropertyWhereUniqueInput,
    user: AuthUser,
  ): Promise<void> {
    const query = new TransactionQuery(['uuid'], { property }, user);

    query.or([(q) => q.filterByActive(), (q) => q.filterByReserved()]);

    const transaction = await prisma.transaction.findFirst(query.build());

    if (transaction) {
      throw new GraphQLError(Errors.ACTIVE_TRANSACTION_ALREADY_EXISTS.message, {
        extensions: {
          code: Errors.ACTIVE_TRANSACTION_ALREADY_EXISTS.code,
        },
      });
    }
  }

  private async ensureTransactionIsUpdatable(
    prisma: PrismaTransactionClient,
    where: TransactionWhereUniqueInput,
    user: AuthUser,
    data?: TransactionUpdateInput,
  ): Promise<void> {
    await this.authorizeTransactionAccess(prisma, where, user);

    if (
      data.status === TransactionStatus.CANCELED ||
      data.status === TransactionStatus.CLOSED
    ) {
      await this.validateTransactionCreator(prisma, where, user);
    }
  }

  private async ensureTransactionIsDeletable(
    prisma: PrismaTransactionClient,
    where: TransactionWhereUniqueInput,
    user: AuthUser,
  ): Promise<void> {
    await this.authorizeTransactionAccess(prisma, where, user);
    await this.validateTransactionCreator(prisma, where, user);
  }

  private async validateTransactionCreator(
    prisma: PrismaTransactionClient,
    where: TransactionWhereUniqueInput,
    user: AuthUser,
  ): Promise<void> {
    const transactionCreatorQuery = new TransactionQuery(
      ['uuid'],
      { uuid: where.uuid },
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

  private async cancelPreviousOwnerOffer(
    prisma: PrismaTransactionClient,
    where: TransactionWhereUniqueInput,
    user: AuthUser,
  ): Promise<void> {
    const query = new OfferQuery(
      ['uuid'],
      { transaction: { uuid: where.uuid } },
      user,
    );
    query.filterByPropertyOwnerType();

    const ownerOffer = await prisma.offer.findFirst(query.build());

    await prisma.transaction.update({
      where,
      data: {
        offers: {
          update: {
            where: {
              uuid: ownerOffer.uuid,
            },
            data: {
              status: OfferStatus.CANCELED,
              deletedAt: new Date(),
            },
          },
        },
      },
    });
  }

  private async prepareUpdatePayload(
    prisma: PrismaTransactionClient,
    data: TransactionUpdateInput,
    where: TransactionWhereUniqueInput,
    user: AuthUser,
  ): Promise<Prisma.TransactionUpdateInput> {
    const { expireAt, price, ...transactionData } = data;

    const activeOffersQuery = new OfferQuery(
      ['uuid'],
      { transaction: { uuid: where.uuid } },
      user,
    );
    activeOffersQuery.filterByActive();

    const activeOffers = await prisma.offer.findMany(activeOffersQuery.build());

    const offerUpdateData: Prisma.OfferUpdateInput = {};

    if (transactionData.status === TransactionStatus.CLOSED)
      offerUpdateData.status = OfferStatus.CLOSED;
    else if (transactionData.status === TransactionStatus.CANCELED)
      offerUpdateData.status = OfferStatus.CANCELED;

    const updateData: Prisma.TransactionUpdateInput = {
      ...transactionData,
      offers: {
        updateMany: {
          where: {
            uuid: {
              in: activeOffers.map((offer) => offer.uuid),
            },
          },
          data: offerUpdateData,
        },
      },
    };

    if (expireAt) updateData.expireAt = new Date(expireAt);

    if (price) {
      const ownerOfferQuery = new OfferQuery(
        ['uuid'],
        { transaction: { uuid: where.uuid } },
        user,
      );
      ownerOfferQuery.selectEntity(['uuid']).filterByPropertyOwnerType();

      const ownerOffer = await prisma.offer.findFirst(ownerOfferQuery.build());

      updateData.offers.create = {
        ...price,
        entity: {
          connect: {
            uuid: ownerOffer.entity.uuid,
          },
        },
      };
    }

    return updateData;
  }
}
