import { UserSelect } from 'src/api/users/models';
import { AgentEntitySelect } from './';

interface AgentPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  username?: boolean;
  email?: boolean;
  isVerified?: boolean;
  language?: boolean;
  entity?: AgentEntitySelect;
  invitedBy?: UserSelect;
  invites?: UserSelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface AgentSelect {
  select?: AgentPrismaSelect;
}
