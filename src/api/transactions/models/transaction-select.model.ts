import { OfferSelect } from '@/api/offers/models';
import { ParticipantSelect } from '@/api/participants/models';
import { PropertySelect } from '@/api/properties/models';

interface TransactionPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  type?: boolean;
  status?: boolean;
  expireAt?: boolean;
  maxTenants?: boolean;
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
