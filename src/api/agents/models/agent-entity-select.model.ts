import type { AddressSelect } from '@/api/addresses/models';
import type { EntitySelect } from '@/api/entities/models';
import type { EntityConnectionSelect } from '@/api/entity-connections/models';
import type { ProfessionSelect } from '@/api/professions/models';
import type { PropertyAccessSelect } from '@/api/property-accesses/models';

interface AgentEntityPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  firstName?: boolean;
  lastName?: boolean;
  fullName?: boolean;
  email?: boolean;
  phone?: boolean;
  type?: boolean;
  avatar?: boolean;
  identityNumber?: boolean;
  entities?: EntitySelect;
  address?: AddressSelect;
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
