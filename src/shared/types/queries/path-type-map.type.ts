import { Entity } from 'src/api/entities/models';

export type PathTypeMap = {
  createdBy: Entity;
  entity: Entity;
  entityOf: Entity;
  owner: Entity;
};
