import { InviteStatus, Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

export class PropertyAccessQuery extends BaseQuery<
  Prisma.PropertyAccessSelect,
  Prisma.PropertyAccessWhereInput,
  Prisma.PropertyAccessWhereUniqueInput,
  Prisma.PropertyAccessOrderByWithRelationInput
> {
  filterByInviteStatus(status: InviteStatus): this {
    this.addCondition({ status });

    return this;
  }

  filterByAgent(uuid: string): this {
    this.addCondition({ agent: { uuid } });

    return this;
  }
}
