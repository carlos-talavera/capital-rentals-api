import type { State } from '@prisma/client';

// Omit automatically generated fields for type safety
type StateSeedData = Omit<
  State,
  'id' | 'uuid' | 'createdAt' | 'updatedAt' | 'deletedAt'
>;

const costaRicaStates: StateSeedData[] = [
  { name: 'San José', countryId: 1 },
  { name: 'Alajuela', countryId: 1 },
  { name: 'Cartago', countryId: 1 },
  { name: 'Heredia', countryId: 1 },
  { name: 'Guanacaste', countryId: 1 },
  { name: 'Puntarenas', countryId: 1 },
  { name: 'Limón', countryId: 1 },
];

export const states: StateSeedData[] = [...costaRicaStates];
