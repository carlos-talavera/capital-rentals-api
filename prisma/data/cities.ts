import type { City } from '@prisma/client';
import { randomUUID } from 'crypto';

// Omit automatically generated fields for type safety
type CitySeedData = Omit<City, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'>;

const costaRicaCities: CitySeedData[] = [
  // San José
  { name: 'San José', uuid: randomUUID(), stateId: 1 },
  { name: 'Escazú', uuid: randomUUID(), stateId: 1 },
  { name: 'Desamparados', uuid: randomUUID(), stateId: 1 },
  { name: 'Puriscal', uuid: randomUUID(), stateId: 1 },
  { name: 'Tarrazú', uuid: randomUUID(), stateId: 1 },
  { name: 'Aserrí', uuid: randomUUID(), stateId: 1 },
  { name: 'Mora', uuid: randomUUID(), stateId: 1 },
  { name: 'Goicoechea', uuid: randomUUID(), stateId: 1 },
  { name: 'Santa Ana', uuid: randomUUID(), stateId: 1 },
  { name: 'Alajuelita', uuid: randomUUID(), stateId: 1 },
  { name: 'Vázquez de Coronado', uuid: randomUUID(), stateId: 1 },
  { name: 'Acosta', uuid: randomUUID(), stateId: 1 },
  { name: 'Tibás', uuid: randomUUID(), stateId: 1 },
  { name: 'Moravia', uuid: randomUUID(), stateId: 1 },
  { name: 'Montes de Oca', uuid: randomUUID(), stateId: 1 },
  { name: 'Turrubares', uuid: randomUUID(), stateId: 1 },
  { name: 'Dota', uuid: randomUUID(), stateId: 1 },
  { name: 'Curridabat', uuid: randomUUID(), stateId: 1 },
  { name: 'Pérez Zeledón', uuid: randomUUID(), stateId: 1 },
  { name: 'León Cortés', uuid: randomUUID(), stateId: 1 },

  // Alajuela
  { name: 'Alajuela', uuid: randomUUID(), stateId: 2 },
  { name: 'San Ramón', uuid: randomUUID(), stateId: 2 },
  { name: 'Grecia', uuid: randomUUID(), stateId: 2 },
  { name: 'San Mateo', uuid: randomUUID(), stateId: 2 },
  { name: 'Atenas', uuid: randomUUID(), stateId: 2 },
  { name: 'Naranjo', uuid: randomUUID(), stateId: 2 },
  { name: 'Palmares', uuid: randomUUID(), stateId: 2 },
  { name: 'Poás', uuid: randomUUID(), stateId: 2 },
  { name: 'Orotina', uuid: randomUUID(), stateId: 2 },
  { name: 'San Carlos', uuid: randomUUID(), stateId: 2 },
  { name: 'Zarcero', uuid: randomUUID(), stateId: 2 },
  { name: 'Sarchí', uuid: randomUUID(), stateId: 2 },
  { name: 'Upala', uuid: randomUUID(), stateId: 2 },
  { name: 'Los Chiles', uuid: randomUUID(), stateId: 2 },
  { name: 'Guatuso', uuid: randomUUID(), stateId: 2 },
  { name: 'Río Cuarto', uuid: randomUUID(), stateId: 2 },

  // Cartago
  { name: 'Cartago', uuid: randomUUID(), stateId: 3 },
  { name: 'Paraíso', uuid: randomUUID(), stateId: 3 },
  { name: 'La Unión', uuid: randomUUID(), stateId: 3 },
  { name: 'Jiménez', uuid: randomUUID(), stateId: 3 },
  { name: 'Turrialba', uuid: randomUUID(), stateId: 3 },
  { name: 'Alvarado', uuid: randomUUID(), stateId: 3 },
  { name: 'Oreamuno', uuid: randomUUID(), stateId: 3 },
  { name: 'El Guarco', uuid: randomUUID(), stateId: 3 },

  // Heredia
  { name: 'Heredia', uuid: randomUUID(), stateId: 4 },
  { name: 'Barva', uuid: randomUUID(), stateId: 4 },
  { name: 'Santo Domingo', uuid: randomUUID(), stateId: 4 },
  { name: 'Santa Bárbara', uuid: randomUUID(), stateId: 4 },
  { name: 'San Rafael', uuid: randomUUID(), stateId: 4 },
  { name: 'San Isidro', uuid: randomUUID(), stateId: 4 },
  { name: 'Belén', uuid: randomUUID(), stateId: 4 },
  { name: 'Flores', uuid: randomUUID(), stateId: 4 },
  { name: 'San Pablo', uuid: randomUUID(), stateId: 4 },
  { name: 'Sarapiquí', uuid: randomUUID(), stateId: 4 },

  // Guanacaste
  { name: 'Liberia', uuid: randomUUID(), stateId: 5 },
  { name: 'Nicoya', uuid: randomUUID(), stateId: 5 },
  { name: 'Santa Cruz', uuid: randomUUID(), stateId: 5 },
  { name: 'Bagaces', uuid: randomUUID(), stateId: 5 },
  { name: 'Carrillo', uuid: randomUUID(), stateId: 5 },
  { name: 'Cañas', uuid: randomUUID(), stateId: 5 },
  { name: 'Abangares', uuid: randomUUID(), stateId: 5 },
  { name: 'Tilarán', uuid: randomUUID(), stateId: 5 },
  { name: 'Nandayure', uuid: randomUUID(), stateId: 5 },
  { name: 'La Cruz', uuid: randomUUID(), stateId: 5 },
  { name: 'Hojancha', uuid: randomUUID(), stateId: 5 },

  // Puntarenas
  { name: 'Puntarenas', uuid: randomUUID(), stateId: 6 },
  { name: 'Esparza', uuid: randomUUID(), stateId: 6 },
  { name: 'Buenos Aires', uuid: randomUUID(), stateId: 6 },
  { name: 'Montes de Oro', uuid: randomUUID(), stateId: 6 },
  { name: 'Osa', uuid: randomUUID(), stateId: 6 },
  { name: 'Quepos', uuid: randomUUID(), stateId: 6 },
  { name: 'Golfito', uuid: randomUUID(), stateId: 6 },
  { name: 'Coto Brus', uuid: randomUUID(), stateId: 6 },
  { name: 'Parrita', uuid: randomUUID(), stateId: 6 },
  { name: 'Corredores', uuid: randomUUID(), stateId: 6 },
  { name: 'Garabito', uuid: randomUUID(), stateId: 6 },

  // Limón
  { name: 'Limón', uuid: randomUUID(), stateId: 7 },
  { name: 'Pococí', uuid: randomUUID(), stateId: 7 },
  { name: 'Siquirres', uuid: randomUUID(), stateId: 7 },
  { name: 'Talamanca', uuid: randomUUID(), stateId: 7 },
  { name: 'Matina', uuid: randomUUID(), stateId: 7 },
  { name: 'Guácimo', uuid: randomUUID(), stateId: 7 },
];

export const cities: CitySeedData[] = [...costaRicaCities];
