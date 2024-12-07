import { EntitySelect } from 'src/api/entities/models';
import { EntityConnectionSelect } from 'src/api/entity-connections/models';
import { ProfessionSelect } from 'src/api/professions/models';
import { PropertyAccessSelect } from 'src/api/property-accesses/models';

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
