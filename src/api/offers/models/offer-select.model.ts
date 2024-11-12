import { EntitySelect } from 'src/api/entities/models';

interface OfferPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  amount?: boolean;
  currency?: boolean;
  status?: boolean;
  entity?: EntitySelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface OfferSelect {
  select?: OfferPrismaSelect;
}
