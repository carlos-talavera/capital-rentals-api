import type { Country } from '@prisma/client';

// Omit automatically generated fields for type safety
type CountrySeedData = Omit<
  Country,
  'id' | 'uuid' | 'createdAt' | 'updatedAt' | 'deletedAt'
>;

export const countries: CountrySeedData[] = [{ name: 'Costa Rica' }];
