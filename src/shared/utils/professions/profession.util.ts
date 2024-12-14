import { ProfessionQuery } from '@/api/professions/profession.query';
import type { PrismaTransactionClient } from '@/shared/types';

export async function getRealtorProfessionUuid(
  prisma: PrismaTransactionClient,
): Promise<string> {
  const query = new ProfessionQuery(['uuid'], {}, null);

  query.filterByRealtorProfession();

  const { uuid } = await prisma.profession.findFirst(query.build());

  return uuid;
}
