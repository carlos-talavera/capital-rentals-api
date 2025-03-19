import type { AgencyWhereUniqueInput } from '@/api/agencies/dto';
import type { EntityType } from '@prisma/client';

interface AuthEntity {
  uuid: string;
  type: EntityType;
}

export interface AuthUser {
  uuid: string;
  entity: AuthEntity;
  agency?: AgencyWhereUniqueInput;
}
