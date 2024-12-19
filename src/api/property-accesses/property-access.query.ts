import type { AgentWhereUniqueInput } from '@/api/agents/dto';
import type {
  PropertyAccessOrderByInput,
  PropertyAccessWhereInput,
  PropertyAccessWhereUniqueInput,
} from '@/api/property-accesses/dto';
import type { PropertyAccessSelect } from '@/api/property-accesses/models';
import type { AuthUser } from '@/shared/auth/models';
import { BaseQuery } from '@/shared/queries/base';
import type { QueryOptions } from '@/shared/types';
import type { Prisma } from '@prisma/client';
import { InviteStatus } from '@prisma/client';

export class PropertyAccessQuery extends BaseQuery<
  Prisma.PropertyAccessSelect,
  Prisma.PropertyAccessWhereInput,
  Prisma.PropertyAccessWhereUniqueInput,
  Prisma.PropertyAccessOrderByWithRelationInput
> {
  constructor(
    select:
      | PropertyAccessSelect['select']
      | (keyof PropertyAccessSelect['select'])[],
    where: PropertyAccessWhereInput,
    user: AuthUser,
    options?: QueryOptions<
      PropertyAccessOrderByInput,
      PropertyAccessWhereUniqueInput
    >,
  ) {
    super(select, where, user, options);

    this.filterByNonDeleted();
  }

  filterByActive(): this {
    this.addCondition({ status: InviteStatus.ACCEPTED });

    return this;
  }

  filterByAgent(where: AgentWhereUniqueInput): this {
    this.addCondition({ agent: { uuid: where.uuid } });

    return this;
  }
}
