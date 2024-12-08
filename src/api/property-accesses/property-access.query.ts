import { InviteStatus, Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';
import { AgentWhereUniqueInput } from '../agents/dto';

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

  filterByAgent(where: AgentWhereUniqueInput): this {
    this.addCondition({ agent: { uuid: where.uuid } });

    return this;
  }
}
