import type { AddressSelect } from '@/api/addresses/models';
import type { ResidentialPropertyDetailSelect } from '@/api/residential-property-details/models';

interface PropertyDetailPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  description?: boolean;
  lotSquareMeters?: boolean;
  constructionSquareMeters?: boolean;
  parkingSquareMeters?: boolean;
  address?: AddressSelect;
  residentialDetails?: ResidentialPropertyDetailSelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface PropertyDetailSelect {
  select?: PropertyDetailPrismaSelect;
}
