import { ForbiddenException, Injectable } from '@nestjs/common';
import { ParticipantAccessLevel, ParticipantStatus } from '@prisma/client';
import { AuthUser } from 'src/shared/auth/models';
import { FilterTransformationService, PrismaService } from 'src/shared/modules';
import { PrismaTransactionClient } from 'src/shared/types';
import { checkRecordExistence } from 'src/shared/utils';
import { TransactionQuery } from '../transactions/transaction.query';
import { ParticipantCreateInput, ParticipantsArgs } from './dto';
import { Participant, ParticipantSelect } from './models';
import { ParticipantQuery } from './participant.query';

@Injectable()
export class ParticipantService {
  constructor(
    private prismaService: PrismaService,
    private filterTransformationService: FilterTransformationService,
  ) {}

  async findAll(
    args: ParticipantsArgs,
    { select }: ParticipantSelect,
  ): Promise<Participant[]> {
    args.where = this.filterTransformationService.transformWhere(args.where);
    const query = new ParticipantQuery({
      select,
      where: args.where,
      orderBy: args.orderBy,
    });
    query.filterByNonDeleted();

    const { where, orderBy, ...builtQuery } = query.build();

    return this.prismaService.participant.findMany({
      ...args,
      select: builtQuery.select,
      where,
      orderBy,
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

    const query = new TransactionQuery();
    query.selectUuid();
    query.filterByUuid(data.transaction.connect.uuid);
    query.filterByParticipantAccess(user.entity.uuid);
    query.filterByParticipantAccessLevel(ParticipantAccessLevel.FULL);

    const { where, ...builtQuery } = query.build();

    const participantAccess = await prisma.transaction.findFirst({
      select: builtQuery.select,
      where,
    });

    if (!participantAccess) {
      throw new ForbiddenException(
        'You do not have access to this transaction.',
      );
    }
  }
}
