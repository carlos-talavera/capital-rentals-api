import { EntitySelect } from 'src/api/entities/models';

interface UserPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  username?: boolean;
  email?: boolean;
  isVerified?: boolean;
  entity?: EntitySelect;
  invitedBy?: UserSelect;
  invites?: UserSelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface UserSelect {
  select?: UserPrismaSelect;
}
