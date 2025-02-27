import type { CitySelect } from '@/api/cities/models';

interface AddressPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  street?: boolean;
  streetNumber?: boolean;
  unitNumber?: boolean;
  neighborhood?: boolean;
  zipCode?: boolean;
  city?: CitySelect;
  entities?: boolean;
  propertyDetails?: boolean;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface AddressSelect {
  select?: AddressPrismaSelect;
}
