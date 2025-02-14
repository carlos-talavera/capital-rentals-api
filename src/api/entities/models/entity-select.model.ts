import type { AddressSelect } from '@/api/addresses/models';
import type { EntityWhereInput } from '@/api/entities/dto';
import type { EntityConnectionSelect } from '@/api/entity-connections/models';
import type { LeadInterestSelect } from '@/api/lead-interests/models';
import type { ProfessionSelect } from '@/api/professions/models';
import type { PropertySelect } from '@/api/properties/models';
import type { PropertyAccessSelect } from '@/api/property-accesses/models';
import type { UserSelect } from '@/api/users/models';

interface EntityPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  firstName?: boolean;
  lastName?: boolean;
  fullName?: boolean;
  email?: boolean;
  phone?: boolean;
  type?: boolean;
  avatar?: boolean;
  createdBy?: EntitySelect;
  entities?: EntitySelect;
  address?: AddressSelect;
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
  where?: EntityWhereInput;
}
