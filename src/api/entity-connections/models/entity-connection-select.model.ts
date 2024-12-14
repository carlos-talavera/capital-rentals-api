import type { EntitySelect } from '@/api/entities/models';

interface EntityConnectionPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  status?: boolean;
  type?: boolean;
  entity?: EntitySelect;
  entityOf?: EntitySelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface EntityConnectionSelect {
  select?: EntityConnectionPrismaSelect;
}
