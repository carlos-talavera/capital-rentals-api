import {
  Injectable,
  NotFoundException,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';

import { PrismaClient } from '@prisma/client';

type Model = keyof Omit<
  PrismaClient,
  | '$connect'
  | '$disconnect'
  | '$on'
  | '$transaction'
  | '$use'
  | '$extends'
  | '$executeRaw'
  | '$queryRaw'
  | '$queryRawUnsafe'
  | '$executeRawUnsafe'
>;

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor() {
    super({
      log: ['query', 'info', `warn`, `error`],
    });
  }

  public async onModuleInit() {
    await this.$connect();
  }

  public async onModuleDestroy() {
    await this.$disconnect();
  }

  public async checkRecordExistence(model: Model, uuid: string): Promise<void> {
    const provider: any = this[model];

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
}
