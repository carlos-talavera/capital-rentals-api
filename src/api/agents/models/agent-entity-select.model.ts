import { EntitySelect } from '@/api/entities/models';
import { EntityConnectionSelect } from '@/api/entity-connections/models';
import { ProfessionSelect } from '@/api/professions/models';
import { PropertyAccessSelect } from '@/api/property-accesses/models';

interface AgentEntityPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  firstName?: boolean;
  lastName?: boolean;
  email?: boolean;
  phone?: boolean;
  type?: boolean;
  avatar?: boolean;
  entities?: EntitySelect;
  profession?: ProfessionSelect;
  accesses?: PropertyAccessSelect;
  connections?: EntityConnectionSelect;
  connectionOf?: EntityConnectionSelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface AgentEntitySelect {
  select?: AgentEntityPrismaSelect;
}
