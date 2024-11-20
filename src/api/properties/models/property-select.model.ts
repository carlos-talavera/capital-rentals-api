import { CitySelect } from 'src/api/cities/models';
import { EntitySelect } from 'src/api/entities/models';
import { PropertyAccessSelect } from 'src/api/property-accesses/models';
import { PropertyDetailSelect } from 'src/api/property-details/models';
import { PropertyMediaSelect } from 'src/api/property-media/models';
import { TransactionSelect } from 'src/api/transactions/models';

interface PropertyPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  address?: boolean;
  description?: boolean;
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
