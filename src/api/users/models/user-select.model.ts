import type { EntitySelect } from '@/api/entities/models';

interface UserPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  emailPasswordId?: boolean;
  username?: boolean;
  email?: boolean;
  isVerified?: boolean;
  language?: boolean;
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
