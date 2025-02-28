import type { EntitySelect } from '@/api/entities/models';
import type { TransactionSelect } from '@/api/transactions/models';

interface AppointmentPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  scheduledAt?: boolean;
  transaction?: TransactionSelect;
  entity?: EntitySelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface AppointmentSelect {
  select?: AppointmentPrismaSelect;
}
