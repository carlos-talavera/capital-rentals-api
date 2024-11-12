import { CitySelect } from 'src/api/cities/models';
import { CountrySelect } from 'src/api/countries/models';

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
