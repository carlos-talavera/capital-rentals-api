import { LeadInterestSelect } from 'src/api/lead-interests/models';
import { ProfessionSelect } from 'src/api/professions/models';
import { PropertySelect } from 'src/api/properties/models';
import { UserSelect } from 'src/api/users/models';

interface EntityPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  firstName?: boolean;
  lastName?: boolean;
  email?: boolean;
  phone?: boolean;
  type?: boolean;
  agent?: UserSelect;
  profession?: ProfessionSelect;
  interests?: LeadInterestSelect;
  properties?: PropertySelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface EntitySelect {
  select?: EntityPrismaSelect;
}
