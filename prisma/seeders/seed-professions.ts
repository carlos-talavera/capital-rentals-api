import { PrismaClient } from '@prisma/client';
import { professions } from 'prisma/data';

const prisma = new PrismaClient();

export async function seedProfessions() {
  for (const profession of professions) {
    await prisma.profession.upsert({
      where: { name: profession.name },
      update: {},
      create: profession,
    });
  }
}
