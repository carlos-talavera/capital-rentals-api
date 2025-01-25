import type { PropertySelect } from '@/api/properties/models';

interface PropertyFolioPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  folio?: boolean;
  property?: PropertySelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface PropertyFolioSelect {
  select?: PropertyFolioPrismaSelect;
}
