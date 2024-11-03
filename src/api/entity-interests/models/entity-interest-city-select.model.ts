import { CitySelect } from 'src/api/cities/models';

interface EntityInterestCityPrismaSelect {
  cities?: CitySelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface EntityInterestCitySelect {
  select?: EntityInterestCityPrismaSelect;
}
