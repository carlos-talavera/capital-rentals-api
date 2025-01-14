import type { PrismaClient } from '@prisma/client';
import { cities } from 'prisma/data';

export async function seedCities(prisma: PrismaClient) {
  for (const city of cities) {
    await prisma.city.upsert({
      where: { name: city.name, stateId: city.stateId },
      update: {},
      create: city,
    });
  }
}
