import { EntitySelect } from 'src/api/entities/models';
import { EntityConnectionSelect } from 'src/api/entity-connections/models';
import { ProfessionSelect } from 'src/api/professions/models';
import { PropertySelect } from 'src/api/properties/models';
import { UserSelect } from 'src/api/users/models';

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
  user?: UserSelect;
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
