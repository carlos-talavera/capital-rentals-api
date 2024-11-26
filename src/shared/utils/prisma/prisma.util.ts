import { NotFoundException } from '@nestjs/common';
import { PrismaModel } from './prisma-model.type';
import { PrismaTransactionClient } from './prisma-transaction-client.type';

// * Question: would passing the prisma instance to the checkRecordExistence method be a good idea?
// * To reuse the connection from the transaction, and to avoid injecting the prisma service where it's not needed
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
