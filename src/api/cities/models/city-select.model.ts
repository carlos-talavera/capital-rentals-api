import { StateSelect } from 'src/api/states/models';

interface CityPrismaSelect {
  id?: boolean;
  name?: boolean;
  state?: StateSelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface CitySelect {
  select?: CityPrismaSelect;
}
