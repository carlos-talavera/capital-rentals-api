import type { AgentWhereUniqueInput } from '@/api/agents/dto';
import { BaseQuery } from '@/shared/queries/base';
import type { Prisma } from '@prisma/client';
import { InviteStatus } from '@prisma/client';

export class PropertyAccessQuery extends BaseQuery<
  Prisma.PropertyAccessSelect,
  Prisma.PropertyAccessWhereInput,
  Prisma.PropertyAccessWhereUniqueInput,
  Prisma.PropertyAccessOrderByWithRelationInput
> {
  filterByActive(): this {
    this.addCondition({ status: InviteStatus.ACCEPTED });

    return this;
  }

  filterByAgent(where: AgentWhereUniqueInput): this {
    this.addCondition({ agent: { uuid: where.uuid } });

    return this;
  }
}
