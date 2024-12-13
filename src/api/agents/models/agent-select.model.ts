import { AgentEntitySelect } from '@/api/agents/models';
import { UserSelect } from '@/api/users/models';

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
