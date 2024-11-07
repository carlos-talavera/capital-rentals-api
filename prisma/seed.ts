import { PrismaClient } from '@prisma/client';
import { seedProfessions } from './seeders';

const prisma = new PrismaClient();

async function main() {
  try {
    await seedProfessions(prisma);
    console.log('Seeding complete!');
  } catch (error) {
    console.error('Error during seeding:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
