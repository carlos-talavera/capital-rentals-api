import type { AddressSelect } from '@/api/addresses/models';
import type { EntitySelect } from '@/api/entities/models';
import type { EntityConnectionSelect } from '@/api/entity-connections/models';
import type { ProfessionSelect } from '@/api/professions/models';
import type { PropertySelect } from '@/api/properties/models';

interface PropertyOwnerPrismaSelect {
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
  createdBy?: EntitySelect;
  address?: AddressSelect;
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
