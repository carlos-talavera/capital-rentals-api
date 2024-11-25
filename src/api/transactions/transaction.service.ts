import { ForbiddenException, Injectable } from '@nestjs/common';
import {
  OfferStatus,
  ParticipantAccessLevel,
  ParticipantStatus,
  PrismaClient,
  TransactionStatus,
} from '@prisma/client';
import { Property } from 'src/api/properties/models';
import { AuthUser } from 'src/shared/auth/models';
import {
  FilterTransformationService,
  PrismaService,
  PropertyFilterService,
  TransactionFilterService,
} from 'src/shared/modules';
import {
  TransactionArgs,
  TransactionCreateInput,
  TransactionsArgs,
} from './dto';
import { Transaction, TransactionSelect } from './models';

@Injectable()
export class TransactionService {
  constructor(
    private prismaService: PrismaService,
    private filterTransformationService: FilterTransformationService,
    private transactionFilterService: TransactionFilterService,
    private propertyFilterService: PropertyFilterService,
  ) {}

  async findOne(
    args: TransactionArgs,
    { select }: TransactionSelect,
    user: AuthUser,
  ): Promise<Transaction> {
    const filter = this.transactionFilterService
      .addExtraFilters(args.where)
      .addNonDeletedFilter()
      .addParticipantAccessFilter(user.entity.uuid)
      .buildFilter();

    return this.prismaService.transaction.findFirst({
      ...args,
      where: filter,
      select,
    });
  }

  async findAll(
    args: TransactionsArgs,
    { select }: TransactionSelect,
  ): Promise<Transaction[]> {
    args.where = this.filterTransformationService.transformWhere(args.where);

    return this.prismaService.transaction.findMany({ ...args, select });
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
    prisma: Partial<PrismaClient>,
    propertyUuid: string,
    user: AuthUser,
  ): Promise<Property> {
    const filter = this.propertyFilterService
      .addExtraFilters({
        uuid: propertyUuid,
      })
      .addNonDeletedFilter()
      .addNonDeletedMediaFilter()
      .addAgentAccessFilter(user.entity.uuid)
      .buildFilter();

    return await prisma.property.findFirst({
      where: filter,
      select: {
        owner: {
          select: {
            uuid: true,
          },
        },
      },
    });
  }
}
