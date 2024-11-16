import { CitySelect } from 'src/api/cities/models';
import { EntitySelect } from 'src/api/entities/models';
import { PropertyDetailSelect } from 'src/api/property-details/models';
import { PropertyMediaSelect } from 'src/api/property-media/models';
import { TransactionSelect } from 'src/api/transactions/models';
import { UserSelect } from 'src/api/users/models';

interface PropertyPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  address?: boolean;
  description?: boolean;
  price?: boolean;
  code?: boolean;
  user?: UserSelect;
  owner?: EntitySelect;
  media?: PropertyMediaSelect;
  city?: CitySelect;
  details?: PropertyDetailSelect;
  transactions?: TransactionSelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface PropertySelect {
  select?: PropertyPrismaSelect;
}
