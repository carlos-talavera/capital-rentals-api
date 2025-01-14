import type { PrismaClient } from '@prisma/client';
import { professions } from 'prisma/data';

export async function seedProfessions(prisma: PrismaClient) {
  for (const profession of professions) {
    await prisma.profession.upsert({
      where: { name: profession.name },
      update: {},
      create: profession,
    });
  }
}
