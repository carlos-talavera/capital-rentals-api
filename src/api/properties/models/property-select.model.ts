import { CitySelect } from '@/api/cities/models';
import { EntitySelect } from '@/api/entities/models';
import { PropertyAccessSelect } from '@/api/property-accesses/models';
import { PropertyDetailSelect } from '@/api/property-details/models';
import { PropertyMediaSelect } from '@/api/property-media/models';
import { TransactionSelect } from '@/api/transactions/models';

interface PropertyPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  code?: boolean;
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
