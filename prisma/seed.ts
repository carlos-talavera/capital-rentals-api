import { PrismaClient } from '@prisma/client';
import { seedCountries, seedProfessions } from './seeders';

const prisma = new PrismaClient();

async function main() {
  try {
    await seedProfessions(prisma);
    await seedCountries(prisma);
    console.log('Seeding complete!');
  } catch (error) {
    console.error('Error during seeding:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
