import {
  ParticipantCreateInput,
  ParticipantsArgs,
} from '@/api/participants/dto';
import { Participant, ParticipantSelect } from '@/api/participants/models';
import { ParticipantQuery } from '@/api/participants/participant.query';
import { TransactionService } from '@/api/transactions/transaction.service';
import { AuthUser } from '@/shared/auth/models';
import { PrismaService } from '@/shared/modules';
import { PrismaTransactionClient } from '@/shared/types';
import { checkRecordExistence } from '@/shared/utils';
import { Injectable } from '@nestjs/common';

@Injectable()
export class ParticipantService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly transactionService: TransactionService,
  ) {}

  public async findAll(
    { where, ...args }: ParticipantsArgs,
    { select }: ParticipantSelect,
    user: AuthUser,
  ): Promise<Participant[]> {
    const query = new ParticipantQuery(select, where, user, args);

    return this.prismaService.participant.findMany(query.build());
  }

  // TODO: check fee percentages
  public async create(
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

  private async ensureParticipantIsCreatable(
    prisma: PrismaTransactionClient,
    data: ParticipantCreateInput,
    user: AuthUser,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'entity', data.entity.connect.uuid);

    await this.transactionService.authorizeTransactionAccess(
      prisma,
      data.transaction.connect,
      user,
    );
  }
}
