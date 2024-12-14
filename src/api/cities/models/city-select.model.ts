import type { StateSelect } from '@/api/states/models';

interface CityPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  name?: boolean;
  state?: StateSelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface CitySelect {
  select?: CityPrismaSelect;
}
