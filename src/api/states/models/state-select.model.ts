import type { CitySelect } from '@/api/cities/models';
import type { CountrySelect } from '@/api/countries/models';

interface StatePrismaSelect {
  id?: boolean;
  uuid?: boolean;
  name?: boolean;
  cities?: CitySelect;
  country?: CountrySelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface StateSelect {
  select?: StatePrismaSelect;
}
