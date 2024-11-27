import { ForbiddenException, Injectable } from '@nestjs/common';
import {
  OfferStatus,
  ParticipantAccessLevel,
  ParticipantStatus,
  TransactionStatus,
} from '@prisma/client';
import { Property } from 'src/api/properties/models';
import { PropertyQuery } from 'src/api/properties/property.query';
import { AuthUser } from 'src/shared/auth/models';
import { FilterTransformationService, PrismaService } from 'src/shared/modules';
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
  constructor(
    private prismaService: PrismaService,
    private filterTransformationService: FilterTransformationService,
  ) {}

  async findOne(
    args: TransactionArgs,
    { select }: TransactionSelect,
    user: AuthUser,
  ): Promise<Transaction> {
    const query = new TransactionQuery({ select, where: args.where });
    query.filterByNonDeleted();
    query.filterByParticipantAccess(user.entity.uuid);

    const { where, ...builtQuery } = query.build();

    return this.prismaService.transaction.findFirst({
      select: builtQuery.select,
      where,
    });
  }

  async findAll(
    args: TransactionsArgs,
    { select }: TransactionSelect,
  ): Promise<Transaction[]> {
    args.where = this.filterTransformationService.transformWhere(args.where);
    const query = new TransactionQuery({
      select,
      where: args.where,
      orderBy: args.orderBy,
    });
    query.filterByNonDeleted();

    const { where, orderBy, ...builtQuery } = query.build();

    return this.prismaService.transaction.findMany({
      ...args,
      select: builtQuery.select,
      where,
      orderBy,
    });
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
          status: TransactionStatus.IN_PROGRESS,
          offers: {
            create: {
              ...offer,
              status: OfferStatus.IN_PROGRESS,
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

  private async findAccessibleProperty(
    prisma: PrismaTransactionClient,
    propertyUuid: string,
    user: AuthUser,
  ): Promise<Property> {
    const query = new PropertyQuery();
    query.selectOwnerUuid();
    query.filterByUuid(propertyUuid);
    query.filterByNonDeleted();
    query.filterByNonDeletedMedia();
    query.filterByAgentAccess(user.entity.uuid);

    const { where, ...builtQuery } = query.build();

    return await prisma.property.findFirst({
      select: builtQuery.select,
      where,
    });
  }
}
