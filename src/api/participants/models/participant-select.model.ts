import type { EntitySelect } from '@/api/entities/models';
import type { ParticipantWhereInput } from '@/api/participants/dto';

interface ParticipantPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  accessLevel?: boolean;
  feePercentage?: boolean;
  status?: boolean;
  entity?: EntitySelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface ParticipantSelect {
  select?: ParticipantPrismaSelect;
  where?: ParticipantWhereInput;
}
