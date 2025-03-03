import type { PrismaClient } from '@prisma/client';
import { states } from 'prisma/data';

export async function seedStates(prisma: PrismaClient) {
  for (const state of states) {
    const existingState = await prisma.state.findFirst({
      where: { name: state.name, countryId: state.countryId },
    });

    if (existingState) {
      continue;
    }

    await prisma.state.create({
      data: state,
    });
  }
}
