import type { PrismaClient } from '@prisma/client';
import { states } from 'prisma/data';

export async function seedStates(prisma: PrismaClient) {
  for (const state of states) {
    await prisma.state.upsert({
      where: { name: state.name, countryId: state.countryId },
      update: {},
      create: state,
    });
  }
}
