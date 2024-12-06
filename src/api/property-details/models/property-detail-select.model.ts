interface PropertyDetailPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  type?: boolean;
  address?: boolean;
  description?: boolean;
  neighborhood?: boolean;
  zipCode?: boolean;
  bedrooms?: boolean;
  bathrooms?: boolean;
  squareMeters?: boolean;
  stories?: boolean;
  parkingSpots?: boolean;
  age?: boolean;
  furnishing?: boolean;
  petFriendly?: boolean;
  airConditioning?: boolean;
  backyard?: boolean;
  frontYard?: boolean;
  garage?: boolean;
  terrace?: boolean;
  pool?: boolean;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface PropertyDetailSelect {
  select?: PropertyDetailPrismaSelect;
}
