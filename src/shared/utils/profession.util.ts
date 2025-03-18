import type { ProfessionCreateOneWithoutEntitiesInput } from '@/api/professions/dto';
import { ProfessionQuery } from '@/api/professions/profession.query';
import type { PrismaTransactionClient } from '@/shared/types';

export async function getRealtorProfession(
  prisma: PrismaTransactionClient,
): Promise<ProfessionCreateOneWithoutEntitiesInput> {
  const query = new ProfessionQuery(['uuid'], {}, null);

  query.filterByRealtorProfession();

  const { uuid } = await prisma.profession.findFirst(query.build());

  return { connect: { uuid } };
}
