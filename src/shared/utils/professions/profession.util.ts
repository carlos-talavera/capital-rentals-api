import { REALTOR_PROFESSION_NAME } from 'src/shared/constants';
import { PrismaTransactionClient } from 'src/shared/types';

export async function getRealtorProfessionUuid(
  prisma: PrismaTransactionClient,
): Promise<string> {
  const { uuid } = await prisma.profession.findFirst({
    where: { name: { equals: REALTOR_PROFESSION_NAME } },
    select: { uuid: true },
  });

  return uuid;
}
