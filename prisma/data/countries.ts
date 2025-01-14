import type { Country } from '@prisma/client';
import { randomUUID } from 'crypto';

// Omit automatically generated fields for type safety
type CountrySeedData = Omit<
  Country,
  'id' | 'createdAt' | 'updatedAt' | 'deletedAt'
>;

export const countries: CountrySeedData[] = [
  { name: 'Costa Rica', uuid: randomUUID() },
];
