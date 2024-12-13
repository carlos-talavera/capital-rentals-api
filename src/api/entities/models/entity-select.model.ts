import { EntityConnectionSelect } from '@/api/entity-connections/models';
import { LeadInterestSelect } from '@/api/lead-interests/models';
import { ProfessionSelect } from '@/api/professions/models';
import { PropertySelect } from '@/api/properties/models';
import { PropertyAccessSelect } from '@/api/property-accesses/models';
import { UserSelect } from '@/api/users/models';

interface EntityPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  firstName?: boolean;
  lastName?: boolean;
  email?: boolean;
  phone?: boolean;
  type?: boolean;
  avatar?: boolean;
  createdBy?: EntitySelect;
  entities?: EntitySelect;
  profession?: ProfessionSelect;
  user?: UserSelect;
  accesses?: PropertyAccessSelect;
  interests?: LeadInterestSelect;
  properties?: PropertySelect;
  connections?: EntityConnectionSelect;
  connectionOf?: EntityConnectionSelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface EntitySelect {
  select?: EntityPrismaSelect;
}
