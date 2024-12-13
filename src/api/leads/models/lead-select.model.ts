import { EntitySelect } from '@/api/entities/models';
import { EntityConnectionSelect } from '@/api/entity-connections/models';
import { LeadInterestSelect } from '@/api/lead-interests/models';
import { ProfessionSelect } from '@/api/professions/models';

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
