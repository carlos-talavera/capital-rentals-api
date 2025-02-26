import type { AddressSelect } from '@/api/addresses/models';
import type { EntitySelect } from '@/api/entities/models';
import type { EntityConnectionSelect } from '@/api/entity-connections/models';
import type { LeadInterestSelect } from '@/api/lead-interests/models';
import type { OfferSelect } from '@/api/offers/models';
import type { ProfessionSelect } from '@/api/professions/models';

interface LeadPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  firstName?: boolean;
  lastName?: boolean;
  fullName?: boolean;
  email?: boolean;
  phone?: boolean;
  type?: boolean;
  avatar?: boolean;
  identityNumber?: boolean;
  createdBy?: EntitySelect;
  address?: AddressSelect;
  profession?: ProfessionSelect;
  interests?: LeadInterestSelect;
  offers?: OfferSelect;
  connections?: EntityConnectionSelect;
  connectionOf?: EntityConnectionSelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface LeadSelect {
  select?: LeadPrismaSelect;
}
