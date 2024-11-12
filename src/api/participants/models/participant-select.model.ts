import { UserSelect } from 'src/api/users/models';

interface ParticipantPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  accessLevel?: boolean;
  feePercentage?: boolean;
  status?: boolean;
  user?: UserSelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface ParticipantSelect {
  select?: ParticipantPrismaSelect;
}
