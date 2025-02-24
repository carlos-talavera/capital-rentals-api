import {
  ParticipantCreateInput,
  ParticipantsArgs,
  ParticipantUpdateInput,
  ParticipantWhereUniqueInput,
} from '@/api/participants/dto';
import { Participant, ParticipantSelect } from '@/api/participants/models';
import { ParticipantQuery } from '@/api/participants/participant.query';
import { ParticipantValidator } from '@/api/participants/participant.validator';
import { AuthUser } from '@/shared/auth/models';
import { PrismaService } from '@/shared/modules';
import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { isUndefined, omit } from 'lodash';

@Injectable()
export class ParticipantService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly participantValidator: ParticipantValidator,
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
      await this.participantValidator.ensureIsCreatable(prisma, data, user);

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
      await this.participantValidator.ensureIsUpdatable(
        prisma,
        where,
        user,
        data,
      );

      const updateData = this.prepareUpdatePayload(data);

      const response = await prisma.participant.update({
        where,
        data: updateData,
        select,
      });

      return response;
    });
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
}
