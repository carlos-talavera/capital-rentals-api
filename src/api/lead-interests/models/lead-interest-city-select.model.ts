import { CitySelect } from 'src/api/cities/models';

interface LeadInterestCityPrismaSelect {
  city?: CitySelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface LeadInterestCitySelect {
  select?: LeadInterestCityPrismaSelect;
}
