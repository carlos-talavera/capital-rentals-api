import type { Country } from '@prisma/client';

type CountrySeedData = Omit<
  Country,
  'id' | 'uuid' | 'createdAt' | 'updatedAt' | 'deletedAt'
>;

export const countries: CountrySeedData[] = [{ name: 'Costa Rica' }];
