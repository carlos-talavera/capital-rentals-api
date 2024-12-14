import type { EntitySelect } from '@/api/entities/models';

interface AuditLogPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  modelType?: boolean;
  modelIds?: boolean;
  action?: boolean;
  originalData?: boolean;
  modifiedData?: boolean;
  user?: EntitySelect;
  timestamp?: boolean;
}

export interface AuditLogSelect {
  select?: AuditLogPrismaSelect;
}
