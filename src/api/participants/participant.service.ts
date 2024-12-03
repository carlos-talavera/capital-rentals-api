import { ForbiddenException, Injectable } from '@nestjs/common';
import { ParticipantAccessLevel } from '@prisma/client';
import { AuthUser } from 'src/shared/auth/models';
import { PrismaService } from 'src/shared/modules';
import { PrismaTransactionClient } from 'src/shared/types';
import { checkRecordExistence } from 'src/shared/utils';
import { TransactionQuery } from '../transactions/transaction.query';
import { ParticipantCreateInput, ParticipantsArgs } from './dto';
import { Participant, ParticipantSelect } from './models';
import { ParticipantQuery } from './participant.query';

@Injectable()
export class ParticipantService {
  constructor(private prismaService: PrismaService) {}

  async findAll(
    { where, ...args }: ParticipantsArgs,
    { select }: ParticipantSelect,
    user: AuthUser,
  ): Promise<Participant[]> {
    const query = new ParticipantQuery(select, where, user, args);
    query.filterByNonDeleted();

    return this.prismaService.participant.findMany(query.build());
  }

  async create(
    data: ParticipantCreateInput,
    { select }: ParticipantSelect,
    user: AuthUser,
  ): Promise<Participant> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensureParticipantIsCreatable(prisma, data, user);

      const response = await prisma.participant.create({
        data,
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

    const query = new TransactionQuery(
      ['uuid'],
      {
        uuid: data.transaction.connect.uuid,
      },
      user,
    );
    query
      .filterByParticipantAccess(user.entity.uuid)
      .filterByParticipantAccessLevel(ParticipantAccessLevel.FULL);

    const participantAccess = await prisma.transaction.findFirst(query.build());

    if (!participantAccess) {
      throw new ForbiddenException(
        'You do not have access to this transaction.',
      );
    }
  }
}
