import type { EntitySelect } from '@/api/entities/models';

interface PartnershipPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  status?: boolean;
  type?: boolean;
  entity?: EntitySelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface PartnershipSelect {
  select?: PartnershipPrismaSelect;
}
