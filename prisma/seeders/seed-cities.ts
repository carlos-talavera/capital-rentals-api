import type { PrismaClient } from '@prisma/client';
import { cities } from 'prisma/data';

export async function seedCities(prisma: PrismaClient) {
  for (const city of cities) {
    const existingCity = await prisma.city.findFirst({
      where: { name: city.name, stateId: city.stateId },
    });

    if (existingCity) {
      continue;
    }

    await prisma.city.create({
      data: city,
    });
  }
}
