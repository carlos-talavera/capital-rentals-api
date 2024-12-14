import type { EntitySelect } from '@/api/entities/models';
import type { PropertySelect } from '@/api/properties/models';

interface PropertyAccessPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  status?: boolean;
  property?: PropertySelect;
  agent?: EntitySelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface PropertyAccessSelect {
  select?: PropertyAccessPrismaSelect;
}
