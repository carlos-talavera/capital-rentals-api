import { ForbiddenException, Injectable } from '@nestjs/common';
import { ParticipantAccessLevel, ParticipantStatus } from '@prisma/client';
import { AuthUser } from 'src/shared/auth/models';
import {
  FilterTransformationService,
  ParticipantFilterService,
  PrismaService,
  TransactionFilterService,
} from 'src/shared/modules';
import {
  checkRecordExistence,
  PrismaTransactionClient,
} from 'src/shared/utils';
import { ParticipantCreateInput, ParticipantsArgs } from './dto';
import { Participant, ParticipantSelect } from './models';

@Injectable()
export class ParticipantService {
  constructor(
    private prismaService: PrismaService,
    private filterTransformationService: FilterTransformationService,
    private participantFilterService: ParticipantFilterService,
    private transactionFilterService: TransactionFilterService,
  ) {}

  async findAll(
    args: ParticipantsArgs,
    { select }: ParticipantSelect,
  ): Promise<Participant[]> {
    args.where = this.filterTransformationService.transformWhere(args.where);
    const filter = this.participantFilterService
      .addExtraFilters(args.where)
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

  async ensureParticipantIsCreatable(
    prisma: PrismaTransactionClient,
    data: ParticipantCreateInput,
    user: AuthUser,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'entity', data.entity.connect.uuid);

    await checkRecordExistence(
      prisma,
      'transaction',
      data.transaction.connect.uuid,
    );

    const filter = this.transactionFilterService
      .addExtraFilters({
        uuid: data.transaction.connect.uuid,
      })
      .addParticipantAccessFilter(user.entity.uuid)
      .addParticipantAccessLevelFilter(ParticipantAccessLevel.FULL)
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
