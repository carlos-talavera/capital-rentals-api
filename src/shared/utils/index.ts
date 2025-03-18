import type { AuthUser } from '@/shared/auth/models';

export * from './city.util';
export * from './deep-merge.util';
export * from './order-by.arg';
export * from './prisma.util';
export * from './profession.util';
export * from './property-detail-validation.util';
export * from './query.util';

export const getCreatorUuid = (user: AuthUser) => {
  return user.agency ? user.agency.uuid : user.entity.uuid;
};
