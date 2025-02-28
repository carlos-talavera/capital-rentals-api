import { OfferQuery } from '@/api/offers/offer.query';
import { PropertyWhereUniqueInput } from '@/api/properties/dto';
import { PropertyQuery } from '@/api/properties/property.query';
import { PropertyOwner } from '@/api/property-owners/models';
import {
  TransactionArgs,
  TransactionCreateDraftInput,
  TransactionCreateInput,
  TransactionsArgs,
  TransactionUpdateInput,
  TransactionWhereUniqueInput,
} from '@/api/transactions/dto';
import { Transaction, TransactionSelect } from '@/api/transactions/models';
import {
  TransactionCreateMutation,
  TransactionDeleteMutation,
  TransactionUpdateMutation,
} from '@/api/transactions/mutations';
import { TransactionQuery } from '@/api/transactions/transaction.query';
import { TransactionValidator } from '@/api/transactions/transaction.validator';
import { AuthUser } from '@/shared/auth/models';
import { PrismaService } from '@/shared/modules';
import { PrismaTransactionClient } from '@/shared/types';
import { ForbiddenException, Injectable } from '@nestjs/common';
import { Currency, OfferStatus, TransactionType } from '@prisma/client';

@Injectable()
export class TransactionService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly transactionValidator: TransactionValidator,
  ) {}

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

  public async createDraft(
    data: TransactionCreateDraftInput,
    { select }: TransactionSelect,
    user: AuthUser,
  ): Promise<Transaction> {
    return this.prismaService.$transaction(async (prisma) => {
      const propertyOwner = await this.validateAndGetPropertyOwner(
        prisma,
        data.property.connect,
        user,
      );

      await this.transactionValidator.ensureIsCreatable(
        prisma,
        data.property.connect,
        user,
      );

      const { property } = data;

      const transactionData: Pick<
        TransactionCreateInput,
        'type' | 'feePercentage'
      > = {
        type: TransactionType.SALE,
        feePercentage: 0,
      };

      const preCreateMutation = new TransactionCreateMutation(
        prisma,
        transactionData,
        select,
        user,
      );

      preCreateMutation
        .setExpireDate(new Date())
        .setPublishDate(new Date())
        .setProperty(property)
        .setParticipants()
        .setPrice(
          { amount: 0, currency: Currency.CRC },
          { uuid: propertyOwner.uuid },
        );

      const response = await prisma.transaction.create(
        preCreateMutation.build(),
      );

      return response;
    });
  }

  public async create(
    data: TransactionCreateInput,
    { select }: TransactionSelect,
    user: AuthUser,
  ): Promise<Transaction> {
    return this.prismaService.$transaction(async (prisma) => {
      const propertyOwner = await this.validateAndGetPropertyOwner(
        prisma,
        data.property.connect,
        user,
      );

      await this.transactionValidator.ensureIsCreatable(
        prisma,
        data.property.connect,
        user,
      );

      const { property, price, expireDate, publishDate, ...transactionData } =
        data;

      const preCreateMutation = new TransactionCreateMutation(
        prisma,
        transactionData,
        select,
        user,
      );

      preCreateMutation
        .setExpireDate(expireDate)
        .setPublishDate(publishDate)
        .setProperty(property)
        .setPrice(price, { uuid: propertyOwner.uuid })
        .setParticipants();

      const response = await prisma.transaction.create(
        preCreateMutation.build(),
      );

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
      await this.transactionValidator.ensureIsUpdatable(prisma, where, user);

      const { expireDate, price, ...updateData } = data;

      const preUpdateMutation = new TransactionUpdateMutation(
        prisma,
        updateData,
        select,
      );

      preUpdateMutation.setExpireDate(expireDate);

      await preUpdateMutation.setPrice(price, where);
      await preUpdateMutation.setCanceledOffers(where);

      if (data.price) await this.cancelPreviousOwnerOffer(prisma, where, user);

      const response = await prisma.transaction.update({
        ...preUpdateMutation.build(),
        where,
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
      await this.transactionValidator.ensureIsUpdatable(prisma, where, user);

      const deletedAt = new Date();

      const preDeleteMutation = new TransactionDeleteMutation(
        prisma,
        { deletedAt },
        select,
      );

      preDeleteMutation.setOffers().setParticipants();

      const response = await prisma.transaction.update({
        ...preDeleteMutation.build(),
        where,
      });

      return response;
    });
  }

  private async validateAndGetPropertyOwner(
    prisma: PrismaTransactionClient,
    where: PropertyWhereUniqueInput,
    user: AuthUser,
  ): Promise<PropertyOwner> {
    const query = new PropertyQuery([], where, user);

    query.selectOwner(['uuid']);

    const property = await prisma.property.findFirst(query.build());

    if (!property) {
      throw new ForbiddenException(
        'Cannot create a transaction for a property that does not exist',
      );
    }

    return property.owner;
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
}
