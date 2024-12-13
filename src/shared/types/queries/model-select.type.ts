import { Entity } from '@/api/entities/models';
import { EntityConnection } from '@/api/entity-connections/models';
import { Property } from '@/api/properties/models';
import { Transaction } from '@/api/transactions/models';
import { Paths } from '@/shared/types/queries/paths.type';

export type ModelSelect =
  | Paths<Property, 2>
  | Paths<Entity, 2>
  | Paths<EntityConnection, 2>
  | Paths<Transaction, 2>;
