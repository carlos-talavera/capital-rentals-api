import { OfferSelect } from 'src/api/offers/models';
import { ParticipantSelect } from 'src/api/participants/models';
import { PropertySelect } from 'src/api/properties/models';

interface TransactionPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  type?: boolean;
  status?: boolean;
  expireAt?: boolean;
  isPublic?: boolean;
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
