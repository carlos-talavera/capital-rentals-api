interface AddressPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  street?: boolean;
  streetNumber?: boolean;
  unitNumber?: boolean;
  neighborhood?: boolean;
  zipCode?: boolean;
  city?: boolean;
  entities?: boolean;
  propertyDetails?: boolean;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface AddressSelect {
  select?: AddressPrismaSelect;
}
