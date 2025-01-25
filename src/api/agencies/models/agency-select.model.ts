import type { AddressSelect } from '@/api/addresses/models';
import type { EntityConnectionSelect } from '@/api/entity-connections/models';

interface AgencyPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  firstName?: boolean;
  lastName?: boolean;
  email?: boolean;
  phone?: boolean;
  type?: boolean;
  avatar?: boolean;
  identityNumber?: boolean;
  address?: AddressSelect;
  connections?: EntityConnectionSelect;
  connectionOf?: EntityConnectionSelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface AgencySelect {
  select?: AgencyPrismaSelect;
}
