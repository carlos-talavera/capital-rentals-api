import type { State } from '@prisma/client';
import { randomUUID } from 'crypto';

// Omit automatically generated fields for type safety
type StateSeedData = Omit<
  State,
  'id' | 'createdAt' | 'updatedAt' | 'deletedAt'
>;

const costaRicaStates: StateSeedData[] = [
  { name: 'San José', uuid: randomUUID(), countryId: 1 },
  { name: 'Alajuela', uuid: randomUUID(), countryId: 1 },
  { name: 'Cartago', uuid: randomUUID(), countryId: 1 },
  { name: 'Heredia', uuid: randomUUID(), countryId: 1 },
  { name: 'Guanacaste', uuid: randomUUID(), countryId: 1 },
  { name: 'Puntarenas', uuid: randomUUID(), countryId: 1 },
  { name: 'Limón', uuid: randomUUID(), countryId: 1 },
];

export const states: StateSeedData[] = [...costaRicaStates];
