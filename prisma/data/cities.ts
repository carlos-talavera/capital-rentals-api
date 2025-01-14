import type { City } from '@prisma/client';

// Omit automatically generated fields for type safety
type CitySeedData = Omit<
  City,
  'id' | 'uuid' | 'createdAt' | 'updatedAt' | 'deletedAt'
>;

const costaRicaCities: CitySeedData[] = [
  // San José
  { name: 'San José', stateId: 1 },
  { name: 'Escazú', stateId: 1 },
  { name: 'Desamparados', stateId: 1 },
  { name: 'Puriscal', stateId: 1 },
  { name: 'Tarrazú', stateId: 1 },
  { name: 'Aserrí', stateId: 1 },
  { name: 'Mora', stateId: 1 },
  { name: 'Goicoechea', stateId: 1 },
  { name: 'Santa Ana', stateId: 1 },
  { name: 'Alajuelita', stateId: 1 },
  { name: 'Vázquez de Coronado', stateId: 1 },
  { name: 'Acosta', stateId: 1 },
  { name: 'Tibás', stateId: 1 },
  { name: 'Moravia', stateId: 1 },
  { name: 'Montes de Oca', stateId: 1 },
  { name: 'Turrubares', stateId: 1 },
  { name: 'Dota', stateId: 1 },
  { name: 'Curridabat', stateId: 1 },
  { name: 'Pérez Zeledón', stateId: 1 },
  { name: 'León Cortés', stateId: 1 },

  // Alajuela
  { name: 'Alajuela', stateId: 2 },
  { name: 'San Ramón', stateId: 2 },
  { name: 'Grecia', stateId: 2 },
  { name: 'San Mateo', stateId: 2 },
  { name: 'Atenas', stateId: 2 },
  { name: 'Naranjo', stateId: 2 },
  { name: 'Palmares', stateId: 2 },
  { name: 'Poás', stateId: 2 },
  { name: 'Orotina', stateId: 2 },
  { name: 'San Carlos', stateId: 2 },
  { name: 'Zarcero', stateId: 2 },
  { name: 'Sarchí', stateId: 2 },
  { name: 'Upala', stateId: 2 },
  { name: 'Los Chiles', stateId: 2 },
  { name: 'Guatuso', stateId: 2 },
  { name: 'Río Cuarto', stateId: 2 },

  // Cartago
  { name: 'Cartago', stateId: 3 },
  { name: 'Paraíso', stateId: 3 },
  { name: 'La Unión', stateId: 3 },
  { name: 'Jiménez', stateId: 3 },
  { name: 'Turrialba', stateId: 3 },
  { name: 'Alvarado', stateId: 3 },
  { name: 'Oreamuno', stateId: 3 },
  { name: 'El Guarco', stateId: 3 },

  // Heredia
  { name: 'Heredia', stateId: 4 },
  { name: 'Barva', stateId: 4 },
  { name: 'Santo Domingo', stateId: 4 },
  { name: 'Santa Bárbara', stateId: 4 },
  { name: 'San Rafael', stateId: 4 },
  { name: 'San Isidro', stateId: 4 },
  { name: 'Belén', stateId: 4 },
  { name: 'Flores', stateId: 4 },
  { name: 'San Pablo', stateId: 4 },
  { name: 'Sarapiquí', stateId: 4 },

  // Guanacaste
  { name: 'Liberia', stateId: 5 },
  { name: 'Nicoya', stateId: 5 },
  { name: 'Santa Cruz', stateId: 5 },
  { name: 'Bagaces', stateId: 5 },
  { name: 'Carrillo', stateId: 5 },
  { name: 'Cañas', stateId: 5 },
  { name: 'Abangares', stateId: 5 },
  { name: 'Tilarán', stateId: 5 },
  { name: 'Nandayure', stateId: 5 },
  { name: 'La Cruz', stateId: 5 },
  { name: 'Hojancha', stateId: 5 },

  // Puntarenas
  { name: 'Puntarenas', stateId: 6 },
  { name: 'Esparza', stateId: 6 },
  { name: 'Buenos Aires', stateId: 6 },
  { name: 'Montes de Oro', stateId: 6 },
  { name: 'Osa', stateId: 6 },
  { name: 'Quepos', stateId: 6 },
  { name: 'Golfito', stateId: 6 },
  { name: 'Coto Brus', stateId: 6 },
  { name: 'Parrita', stateId: 6 },
  { name: 'Corredores', stateId: 6 },
  { name: 'Garabito', stateId: 6 },

  // Limón
  { name: 'Limón', stateId: 7 },
  { name: 'Pococí', stateId: 7 },
  { name: 'Siquirres', stateId: 7 },
  { name: 'Talamanca', stateId: 7 },
  { name: 'Matina', stateId: 7 },
  { name: 'Guácimo', stateId: 7 },
];

export const cities: CitySeedData[] = [...costaRicaCities];
