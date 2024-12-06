import { EntitySelect } from 'src/api/entities/models';
import { TransactionSelect } from 'src/api/transactions/models';

interface OfferPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  amount?: boolean;
  currency?: boolean;
  status?: boolean;
  entity?: EntitySelect;
  transaction?: TransactionSelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface OfferSelect {
  select?: OfferPrismaSelect;
}
