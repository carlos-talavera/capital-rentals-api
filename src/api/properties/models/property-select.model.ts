import type { CitySelect } from '@/api/cities/models';
import type { EntitySelect } from '@/api/entities/models';
import type { PropertyAccessSelect } from '@/api/property-accesses/models';
import type { PropertyDetailSelect } from '@/api/property-details/models';
import type { PropertyMediaSelect } from '@/api/property-media/models';
import type { TransactionSelect } from '@/api/transactions/models';

interface PropertyPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  code?: boolean;
  purposes?: boolean;
  owner?: EntitySelect;
  media?: PropertyMediaSelect;
  city?: CitySelect;
  details?: PropertyDetailSelect;
  transactions?: TransactionSelect;
  accesses?: PropertyAccessSelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface PropertySelect {
  select?: PropertyPrismaSelect;
}
