import { EntitySelect } from '@/api/entities/models';
import { EntityConnectionSelect } from '@/api/entity-connections/models';
import { ProfessionSelect } from '@/api/professions/models';
import { PropertySelect } from '@/api/properties/models';

interface PropertyOwnerPrismaSelect {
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
  properties?: PropertySelect;
  connections?: EntityConnectionSelect;
  connectionOf?: EntityConnectionSelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface PropertyOwnerSelect {
  select?: PropertyOwnerPrismaSelect;
}
