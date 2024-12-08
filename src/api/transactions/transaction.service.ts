import { ForbiddenException, Injectable } from '@nestjs/common';
import { ParticipantAccessLevel, ParticipantStatus } from '@prisma/client';
import { Property } from 'src/api/properties/models';
import { PropertyQuery } from 'src/api/properties/property.query';
import { AuthUser } from 'src/shared/auth/models';
import { PrismaService } from 'src/shared/modules';
import { PrismaTransactionClient } from 'src/shared/types';
import {
  TransactionArgs,
  TransactionCreateInput,
  TransactionsArgs,
} from './dto';
import { Transaction, TransactionSelect } from './models';
import { TransactionQuery } from './transaction.query';

@Injectable()
export class TransactionService {
  constructor(private prismaService: PrismaService) {}

  async findOne(
    { where }: TransactionArgs,
    { select }: TransactionSelect,
    user: AuthUser,
  ): Promise<Transaction> {
    const query = new TransactionQuery(select, where, user);

    return this.prismaService.transaction.findFirst(query.build());
  }

  async findAll(
    { where, ...args }: TransactionsArgs,
    { select }: TransactionSelect,
    user: AuthUser,
  ): Promise<Transaction[]> {
    const query = new TransactionQuery(select, where, user, args);

    return this.prismaService.transaction.findMany(query.build());
  }

  async create(
    data: TransactionCreateInput,
    { select }: TransactionSelect,
    user: AuthUser,
  ): Promise<Transaction> {
    return this.prismaService.$transaction(async (prisma) => {
      const property = await this.findAccessibleProperty(
        prisma,
        data.property.connect.uuid,
        user,
      );

      if (!property) {
        throw new ForbiddenException(
          'Cannot create a transaction for a property that does not exist',
        );
      }

      // TODO: create CRON Job to check if the transaction has expired, or create expireTransactions method
      const { offer, expireAt, ...transactionData } = data;

      const response = await prisma.transaction.create({
        data: {
          ...transactionData,
          expireAt: new Date(expireAt),
          offers: {
            create: {
              ...offer,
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

  async authorizeTransactionAccess(
    prisma: PrismaTransactionClient,
    transactionUuid: string,
    user: AuthUser,
  ): Promise<void> {
    const query = new TransactionQuery(
      ['uuid'],
      {
        uuid: transactionUuid,
      },
      user,
    );
    query.filterByActive();

    const transaction = await prisma.transaction.findFirst(query.build());

    if (!transaction) {
      throw new ForbiddenException(
        'You do not have access to this transaction.',
      );
    }
  }

  private async findAccessibleProperty(
    prisma: PrismaTransactionClient,
    propertyUuid: string,
    user: AuthUser,
  ): Promise<Property> {
    const query = new PropertyQuery([], { uuid: propertyUuid }, user);

    query.selectOwner(['uuid']);

    return prisma.property.findFirst(query.build());
  }
}
