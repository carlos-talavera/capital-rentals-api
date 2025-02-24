import { EntityConnectionQuery } from '@/api/entity-connections/entity-connection.query';
import {
  ParticipantCreateInput,
  ParticipantUpdateInput,
  ParticipantWhereUniqueInput,
} from '@/api/participants/dto';
import { ParticipantQuery } from '@/api/participants/participant.query';
import { TransactionValidator } from '@/api/transactions/transaction.validator';
import { AuthUser } from '@/shared/auth/models';
import { PrismaTransactionClient } from '@/shared/types';
import { checkRecordExistence } from '@/shared/utils';
import {
  BadRequestException,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { ParticipantStatus } from '@prisma/client';

@Injectable()
export class ParticipantValidator {
  constructor(private readonly transactionValidator: TransactionValidator) {}

  public async ensureIsCreatable(
    prisma: PrismaTransactionClient,
    data: ParticipantCreateInput,
    user: AuthUser,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'entity', data.entity.connect.uuid);

    await this.transactionValidator.authorizeAccess(
      prisma,
      data.transaction.connect,
      user,
    );

    const connectionQuery = new EntityConnectionQuery(['uuid'], {}, user);

    connectionQuery.filterByActive().filterByPartnership();

    const connections = await prisma.entityConnection.findMany(
      connectionQuery.build(),
    );

    if (connections.length === 0) {
      throw new ForbiddenException(
        'You must have an active partnership with the agent to invite them',
      );
    }

    const feePercentages = data.participantFees.reduce(
      (acc, cur) => acc + cur.feePercentage,
      0,
    );

    if (feePercentages !== 100) {
      throw new BadRequestException('Fee percentages must add up to 100');
    }

    await this.validateParticipantFees(prisma, data, user);
  }

  public async ensureIsUpdatable(
    prisma: PrismaTransactionClient,
    where: ParticipantWhereUniqueInput,
    user: AuthUser,
    data: ParticipantUpdateInput,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'participant', where.uuid);

    await this.transactionValidator.authorizeAccess(
      prisma,
      data.transaction.connect,
      user,
    );

    const query = new ParticipantQuery(
      ['status'],
      {
        uuid: where.uuid,
        transaction: { uuid: data.transaction.connect.uuid },
      },
      user,
    );

    const participant = await prisma.participant.findFirst(query.build());

    if (participant.status !== ParticipantStatus.REQUESTED) {
      throw new ForbiddenException(
        'Cannot update a participant that is not requested',
      );
    }
  }

  private async validateParticipantFees(
    prisma: PrismaTransactionClient,
    data: ParticipantCreateInput,
    user: AuthUser,
  ): Promise<void> {
    const existingParticipantQuery = new ParticipantQuery(
      ['uuid', 'feePercentage'],
      { transaction: { uuid: data.transaction.connect.uuid } },
      user,
    );

    existingParticipantQuery.selectEntity(['uuid']);

    const existingParticipants = await prisma.participant.findMany(
      existingParticipantQuery.build(),
    );

    for (const participant of existingParticipants) {
      const oldFeePercentage = participant.feePercentage;
      const newFeePercentage = data.participantFees.find(
        (participantFee) => participantFee.uuid === participant.uuid,
      ).feePercentage;

      if (
        newFeePercentage !== oldFeePercentage &&
        participant.entity.uuid !== user.entity.uuid
      ) {
        throw new ForbiddenException(
          'You cannot change the fee percentage of another participant',
        );
      }

      if (newFeePercentage > oldFeePercentage) {
        throw new BadRequestException(
          'The new fee percentage must be less than or equal to the old fee percentage',
        );
      }
    }
  }
}
