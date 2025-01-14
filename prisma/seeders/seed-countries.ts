import type { PrismaClient } from '@prisma/client';
import { countries } from 'prisma/data';

export async function seedCountries(prisma: PrismaClient) {
  for (const country of countries) {
    await prisma.country.upsert({
      where: { name: country.name },
      update: {},
      create: country,
    });
  }
}
