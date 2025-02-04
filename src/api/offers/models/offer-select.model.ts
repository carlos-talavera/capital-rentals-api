import type { EntitySelect } from '@/api/entities/models';
import type { OfferWhereInput } from '@/api/offers/dto';
import type { TransactionSelect } from '@/api/transactions/models';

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
  where?: OfferWhereInput;
}
