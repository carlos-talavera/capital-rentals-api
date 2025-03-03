import type { CitySelect } from '@/api/cities/models';
import type { EntitySelect } from '@/api/entities/models';
import type { PropertyDetailSelect } from '@/api/property-details/models';

interface AddressPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  street?: boolean;
  streetNumber?: boolean;
  unitNumber?: boolean;
  neighborhood?: boolean;
  zipCode?: boolean;
  city?: CitySelect;
  entities?: EntitySelect;
  propertyDetails?: PropertyDetailSelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface AddressSelect {
  select?: AddressPrismaSelect;
}
