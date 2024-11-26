import { NotFoundException } from '@nestjs/common';
import { PrismaModel } from './prisma-model.type';
import { PrismaTransactionClient } from './prisma-transaction-client.type';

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
