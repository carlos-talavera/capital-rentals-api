import { ForbiddenException, Injectable } from '@nestjs/common';
import {
  OfferStatus,
  ParticipantAccessLevel,
  ParticipantStatus,
  Prisma,
  PrismaClient,
  TransactionStatus,
} from '@prisma/client';
import { Property } from 'src/api/properties/models';
import { PropertyService } from 'src/api/properties/property.service';
import { AuthUser } from 'src/shared/auth/models';
import { FilterTransformationService, PrismaService } from 'src/shared/modules';
import {
  TransactionArgs,
  TransactionCreateInput,
  TransactionsArgs,
} from './dto';
import { Transaction, TransactionSelect } from './models';

@Injectable()
export class TransactionService {
  private filter: Prisma.TransactionWhereInput = {};

  constructor(
    private prismaService: PrismaService,
    private filterTransformationService: FilterTransformationService,
    private propertyService: PropertyService,
  ) {}

  async findOne(
    args: TransactionArgs,
    { select }: TransactionSelect,
    user: AuthUser,
  ): Promise<Transaction> {
    const filter = this.addExtraFilters(args.where)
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

  addNonDeletedFilter(): this {
    this.filter = {
      ...this.filter,
      deletedAt: null,
    };

    return this;
  }

  addParticipantAccessFilter(uuid: string): this {
    if (!this.filter.participants) {
      this.filter.participants = { some: {} };
    }

    this.filter.participants.some = {
      ...this.filter.participants.some,
      entity: {
        uuid,
      },
    };

    return this;
  }

  addParticipantFullAccessFilter(): this {
    if (!this.filter.participants) {
      this.filter.participants = { some: {} };
    }

    this.filter.participants.some = {
      ...this.filter.participants.some,
      accessLevel: ParticipantAccessLevel.FULL,
    };

    return this;
  }

  addExtraFilters(filters: Prisma.TransactionWhereInput): this {
    this.filter = {
      ...this.filter,
      ...filters,
    };

    return this;
  }

  buildFilter(): Prisma.TransactionWhereInput {
    const builtFilter = this.filter;
    this.filter = {};
    return builtFilter;
  }

  private async findAccessibleProperty(
    prisma: Partial<PrismaClient>,
    propertyUuid: string,
    user: AuthUser,
  ): Promise<Property> {
    const filter = this.propertyService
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
