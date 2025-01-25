interface ResidentialPropertyDetailPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  type?: boolean;
  bedrooms?: boolean;
  bathrooms?: boolean;
  closets?: boolean;
  constructionSquareMeters?: boolean;
  parkingSquareMeters?: boolean;
  stories?: boolean;
  floor?: boolean;
  parkingSpots?: boolean;
  age?: boolean;
  furnished?: boolean;
  petFriendly?: boolean;
  airConditioning?: boolean;
  backyard?: boolean;
  frontYard?: boolean;
  garage?: boolean;
  terrace?: boolean;
  pool?: boolean;
  diningRoom?: boolean;
  kitchen?: boolean;
  gated?: boolean;
  alarm?: boolean;
  livingRoom?: boolean;
  tvRoom?: boolean;
  sewage?: boolean;
  septicTank?: boolean;
  serviceArea?: boolean;
  waterPump?: boolean;
  hotWater?: boolean;
  waterTank?: boolean;
  walled?: boolean;
  securityGuard?: boolean;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface ResidentialPropertyDetailSelect {
  select?: ResidentialPropertyDetailPrismaSelect;
}
