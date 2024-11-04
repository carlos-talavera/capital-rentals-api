import { EntitySelect } from 'src/api/entities/models';
import { PropertySelect } from 'src/api/properties/models';

interface UserPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  username?: boolean;
  email?: boolean;
  isVerified?: boolean;
  contacts?: EntitySelect;
  properties?: PropertySelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface UserSelect {
  select?: UserPrismaSelect;
}
