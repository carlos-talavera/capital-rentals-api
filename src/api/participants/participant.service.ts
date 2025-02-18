import { EntityConnectionQuery } from '@/api/entity-connections/entity-connection.query';
import {
  ParticipantCreateInput,
  ParticipantsArgs,
  ParticipantUpdateInput,
  ParticipantWhereUniqueInput,
} from '@/api/participants/dto';
import { Participant, ParticipantSelect } from '@/api/participants/models';
import { ParticipantQuery } from '@/api/participants/participant.query';
import { TransactionService } from '@/api/transactions/transaction.service';
import { AuthUser } from '@/shared/auth/models';
import { PrismaService } from '@/shared/modules';
import { PrismaTransactionClient } from '@/shared/types';
import { checkRecordExistence } from '@/shared/utils';
import {
  BadRequestException,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { ParticipantStatus, Prisma } from '@prisma/client';
import { isUndefined, omit } from 'lodash';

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

  public async create(
    data: ParticipantCreateInput,
    { select }: ParticipantSelect,
    user: AuthUser,
  ): Promise<Participant> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensureParticipantIsCreatable(prisma, data, user);

      const createData = this.prepareCreatePayload(data);

      for (const participantFee of data.participantFees) {
        const existingParticipant = !isUndefined(participantFee.uuid);

        if (existingParticipant) {
          await prisma.participant.update({
            where: {
              uuid: participantFee.uuid,
            },
            data: {
              feePercentage: participantFee.feePercentage,
            },
          });
        }
      }

      const response = await prisma.participant.create({
        data: createData,
        select,
      });

      return response;
    });
  }

  public async update(
    data: ParticipantUpdateInput,
    where: ParticipantWhereUniqueInput,
    { select }: ParticipantSelect,
    user: AuthUser,
  ): Promise<Participant> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensureParticipantIsUpdatable(prisma, where, user, data);

      const updateData = this.prepareUpdatePayload(data);

      const response = await prisma.participant.update({
        where,
        data: updateData,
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

    await this.validateExistingParticipantFees(prisma, data, user);
  }

  private async ensureParticipantIsUpdatable(
    prisma: PrismaTransactionClient,
    where: ParticipantWhereUniqueInput,
    user: AuthUser,
    data: ParticipantUpdateInput,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'participant', where.uuid);

    await this.transactionService.authorizeTransactionAccess(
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

  private prepareCreatePayload(
    data: ParticipantCreateInput,
  ): Prisma.ParticipantCreateInput {
    const { participantFees, ...participantData } = data;

    const createData: Prisma.ParticipantCreateInput = {
      ...participantData,
      feePercentage: 0,
    };

    createData.feePercentage = participantFees.find((participantFee) =>
      isUndefined(participantFee.uuid),
    ).feePercentage;

    return createData;
  }

  private prepareUpdatePayload(
    data: ParticipantUpdateInput,
  ): Prisma.ParticipantUpdateInput {
    const participantData = omit(data, ['transaction']);

    const updateData: Prisma.ParticipantUpdateInput = participantData;

    return updateData;
  }

  private async validateExistingParticipantFees(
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
