import type { OfferSelect } from '@/api/offers/models';
import type { ParticipantSelect } from '@/api/participants/models';
import type { PropertySelect } from '@/api/properties/models';

interface TransactionPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  type?: boolean;
  status?: boolean;
  expireDate?: boolean;
  publishDate?: boolean;
  price?: boolean;
  priceCurrency?: boolean;
  maxTenants?: boolean;
  feePercentage?: boolean;
  property?: PropertySelect;
  offers?: OfferSelect;
  participants?: ParticipantSelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface TransactionSelect {
  select?: TransactionPrismaSelect;
}
