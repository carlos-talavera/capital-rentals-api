import type { PropertyMediaWhereInput } from '@/api/property-media/dto';

interface PropertyMediaPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  url?: boolean;
  type?: boolean;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface PropertyMediaSelect {
  select?: PropertyMediaPrismaSelect;
  where: PropertyMediaWhereInput;
}
