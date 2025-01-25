import type { Entity } from '@/api/entities/models';
import type { EntityConnection } from '@/api/entity-connections/models';
import type { LeadInterest } from '@/api/lead-interests/models';
import type { Property } from '@/api/properties/models';
import type { Transaction } from '@/api/transactions/models';
import type { Paths } from '@/shared/types/queries/paths.type';

export type ModelSelect =
  | Paths<Property, 2>
  | Paths<Entity, 2>
  | Paths<EntityConnection, 2>
  | Paths<Transaction, 3>
  | Paths<LeadInterest, 2>;
