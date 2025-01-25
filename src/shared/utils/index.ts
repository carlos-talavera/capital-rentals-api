import type { AuthUser } from '@/shared/auth/models';

export * from './cities/city.util';
export * from './lodash/deep-merge.util';
export * from './order-by/order-by.arg';
export * from './prisma/prisma.util';
export * from './professions/profession.util';
export * from './queries/condition.util';
export * from './queries/select.util';
export * from './validations/property-detail-validation.util';

export const getCreatorUuid = (user: AuthUser) => {
  return user.agency ? user.agency.connect.uuid : user.entity.uuid;
};
