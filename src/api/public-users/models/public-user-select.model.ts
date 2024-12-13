import { PublicUserEntitySelect } from './';

interface PublicUserPrismaSelect {
  uuid?: boolean;
  entity?: PublicUserEntitySelect;
}

export interface PublicUserSelect {
  select?: PublicUserPrismaSelect;
}
