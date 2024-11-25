import { ForbiddenException, Injectable } from '@nestjs/common';
import { ParticipantStatus, Prisma, PrismaClient } from '@prisma/client';
import { TransactionService } from 'src/api/transactions/transaction.service';
import { AuthUser } from 'src/shared/auth/models';
import { FilterTransformationService, PrismaService } from 'src/shared/modules';
import { ParticipantCreateInput, ParticipantsArgs } from './dto';
import { Participant, ParticipantSelect } from './models';

@Injectable()
export class ParticipantService {
  private filter: Prisma.ParticipantWhereInput = {};

  constructor(
    private prismaService: PrismaService,
    private filterTransformationService: FilterTransformationService,
    private transactionService: TransactionService,
  ) {}

  async findAll(
    args: ParticipantsArgs,
    { select }: ParticipantSelect,
  ): Promise<Participant[]> {
    args.where = this.filterTransformationService.transformWhere(args.where);
    const filter = this.addExtraFilters(args.where)
      .addNonDeletedFilter()
      .buildFilter();

    return this.prismaService.participant.findMany({
      ...args,
      where: filter,
      select,
    });
  }

  async create(
    data: ParticipantCreateInput,
    { select }: ParticipantSelect,
    user: AuthUser,
  ): Promise<Participant> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensureParticipantIsCreatable(prisma, data, user);

      const response = await prisma.participant.create({
        data: {
          ...data,
          status: ParticipantStatus.PENDING,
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

  addExtraFilters(filters: Prisma.ParticipantWhereInput): this {
    this.filter = {
      ...this.filter,
      ...filters,
    };

    return this;
  }

  buildFilter(): Prisma.ParticipantWhereInput {
    const builtFilter = this.filter;
    this.filter = {};
    return builtFilter;
  }

  async ensureParticipantIsCreatable(
    prisma: Partial<PrismaClient>,
    data: ParticipantCreateInput,
    user: AuthUser,
  ): Promise<void> {
    await this.prismaService.checkRecordExistence(
      'entity',
      data.entity.connect.uuid,
    );

    await this.prismaService.checkRecordExistence(
      'transaction',
      data.transaction.connect.uuid,
    );

    const filter = this.transactionService
      .addExtraFilters({
        uuid: data.transaction.connect.uuid,
      })
      .addParticipantAccessFilter(user.entity.uuid)
      .addParticipantFullAccessFilter()
      .buildFilter();

    const participantAccess = await prisma.transaction.findFirst({
      where: filter,
      select: { uuid: true },
    });

    if (!participantAccess) {
      throw new ForbiddenException(
        'You do not have access to this transaction.',
      );
    }
  }
}
