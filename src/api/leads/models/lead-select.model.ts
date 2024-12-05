import { EntitySelect } from 'src/api/entities/models';
import { EntityConnectionSelect } from 'src/api/entity-connections/models';
import { LeadInterestSelect } from 'src/api/lead-interests/models';
import { ProfessionSelect } from 'src/api/professions/models';
import { UserSelect } from 'src/api/users/models';

interface LeadPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  firstName?: boolean;
  lastName?: boolean;
  email?: boolean;
  phone?: boolean;
  type?: boolean;
  avatar?: boolean;
  createdBy?: EntitySelect;
  profession?: ProfessionSelect;
  user?: UserSelect;
  interests?: LeadInterestSelect;
  connections?: EntityConnectionSelect;
  connectionOf?: EntityConnectionSelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface LeadSelect {
  select?: LeadPrismaSelect;
}
