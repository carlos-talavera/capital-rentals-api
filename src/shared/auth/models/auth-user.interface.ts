import type { AgencyWhereUniqueInput } from '@/api/agencies/dto';

interface AuthEntity {
  uuid: string;
  firstName: string;
  lastName: string;
  avatar: string | null;
}

export interface AuthUser {
  uuid: string;
  email: string;
  entity: AuthEntity;
  agency?: AgencyWhereUniqueInput;
}
