import { EntityType } from '@prisma/client';

export interface AuthUser {
  uuid: string;
  entity: {
    type: EntityType;
  };
}
