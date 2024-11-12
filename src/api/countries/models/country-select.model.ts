import { StateSelect } from 'src/api/states/models';

interface CountryPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  name?: boolean;
  states?: StateSelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface CountrySelect {
  select?: CountryPrismaSelect;
}
