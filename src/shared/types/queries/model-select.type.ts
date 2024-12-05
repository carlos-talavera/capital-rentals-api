import { Entity } from 'src/api/entities/models';
import { EntityConnection } from 'src/api/entity-connections/models';
import { Property } from 'src/api/properties/models';
import { Transaction } from 'src/api/transactions/models';
import { Paths } from './paths.types';

export type ModelSelect =
  | Paths<Property, 2>
  | Paths<Entity, 2>
  | Paths<EntityConnection, 2>
  | Paths<Transaction, 2>;
