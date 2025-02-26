import type { ParticipantCreateInput } from '@/api/participants/dto';
import type { ParticipantSelect } from '@/api/participants/models';
import type { AuthUser } from '@/shared/auth/models';
import { BaseMutation } from '@/shared/mutations/base';
import type { PrismaTransactionClient } from '@/shared/types';
import { type Prisma } from '@prisma/client';
import { isUndefined } from 'lodash';

export class ParticipantCreateMutation extends BaseMutation<
  Prisma.ParticipantCreateInput,
  ParticipantSelect['select']
> {
  constructor(
    prisma: PrismaTransactionClient,
    data: Omit<ParticipantCreateInput, 'participantFees'>,
    select?: ParticipantSelect['select'],
    user?: AuthUser,
  ) {
    super(prisma, data, select, user);
  }

  public setParticipantFees(
    participantFees: ParticipantCreateInput['participantFees'],
  ): this {
    return this.merge({
      feePercentage: participantFees.find((participantFee) =>
        isUndefined(participantFee.uuid),
      ).feePercentage,
    });
  }
}
