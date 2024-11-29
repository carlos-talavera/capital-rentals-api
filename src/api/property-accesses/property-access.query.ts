import { InviteStatus, Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

export class PropertyAccessQuery extends BaseQuery<
  Prisma.PropertyAccessSelect,
  Prisma.PropertyAccessWhereInput,
  Prisma.PropertyAccessWhereUniqueInput,
  Prisma.PropertyAccessOrderByWithRelationInput
> {
  filterByPropertyUuid(uuid: string): this {
    this.addCondition({ property: { uuid } });

    return this;
  }

  filterByInviteStatus(status: InviteStatus): this {
    this.addCondition({ status });

    return this;
  }

  filterByAgentUuid(uuid: string): this {
    this.addCondition({ agent: { uuid } });

    return this;
  }

  filterByAgentUuidIn(uuids: string[]): this {
    this.addNestedCondition('agent', 'uuid', { in: uuids });

    return this;
  }

  filterByAgentCreatedByUuid(uuid: string): this {
    this.addNestedCondition('agent', 'createdBy', { uuid });

    return this;
  }
}
