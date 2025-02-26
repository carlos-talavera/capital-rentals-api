import type { ParticipantUpdateInput } from '@/api/participants/dto';
import type { ParticipantSelect } from '@/api/participants/models';
import type { AuthUser } from '@/shared/auth/models';
import { BaseMutation } from '@/shared/mutations/base';
import type { PrismaTransactionClient } from '@/shared/types';
import { type Prisma } from '@prisma/client';
import { omit } from 'lodash';

export class ParticipantUpdateMutation extends BaseMutation<
  Prisma.ParticipantUpdateInput,
  ParticipantSelect['select']
> {
  constructor(
    prisma: PrismaTransactionClient,
    data: ParticipantUpdateInput,
    select?: ParticipantSelect['select'],
    user?: AuthUser,
  ) {
    super(prisma, omit(data, ['transaction']), select, user);
  }
}
