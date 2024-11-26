import { EntityConnectionSelect } from 'src/api/entity-connections/models';
import { LeadInterestSelect } from 'src/api/lead-interests/models';
import { ProfessionSelect } from 'src/api/professions/models';
import { PropertySelect } from 'src/api/properties/models';
import { PropertyAccessSelect } from 'src/api/property-accesses/models';
import { UserSelect } from 'src/api/users/models';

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
