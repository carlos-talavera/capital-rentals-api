import type { PrismaTransactionClient } from '@/shared/types';
import { NotFoundException } from '@nestjs/common';

type PrismaModel = keyof PrismaTransactionClient;

export async function checkRecordExistence(
  prisma: PrismaTransactionClient,
  model: PrismaModel,
  uuid: string,
): Promise<void> {
  const provider: any = prisma[model];

  const record = await provider.findUnique({
    where: {
      uuid,
    },
    select: { deletedAt: true },
  });

  if (!record || record.deletedAt) {
    throw new NotFoundException(
      `Record in model '${model.toString()}' not found`,
    );
  }
}
