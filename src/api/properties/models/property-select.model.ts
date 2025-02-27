import type { EntitySelect } from '@/api/entities/models';
import type { PropertyAccessSelect } from '@/api/property-accesses/models';
import type { PropertyDetailSelect } from '@/api/property-details/models';
import type { PropertyFolioSelect } from '@/api/property-folios/models';
import type { PropertyMediaSelect } from '@/api/property-media/models';
import type { TransactionSelect } from '@/api/transactions/models';

interface PropertyPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  code?: boolean;
  uses?: boolean;
  cadastralPlan?: boolean;
  cadastralNumber?: boolean;
  parcelNumber?: boolean;
  mortgageLien?: boolean;
  lienHolder?: boolean;
  phone?: boolean;
  owner?: EntitySelect;
  media?: PropertyMediaSelect;
  folios?: PropertyFolioSelect;
  details?: PropertyDetailSelect;
  transactions?: TransactionSelect;
  accesses?: PropertyAccessSelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface PropertySelect {
  select?: PropertyPrismaSelect;
}
