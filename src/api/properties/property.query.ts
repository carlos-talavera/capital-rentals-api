import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

export class PropertyQuery extends BaseQuery<
  Prisma.PropertySelect,
  Prisma.PropertyWhereInput,
  Prisma.PropertyWhereUniqueInput,
  Prisma.PropertyOrderByWithRelationInput
> {
  selectOwnerUuid(): this {
    if (!this.select.owner || typeof this.select.owner !== 'object') {
      this.select.owner = { select: {} };
    }

    this.select.owner.select = {
      ...this.select.owner.select,
      uuid: true,
    };

    return this;
  }

  filterByNonDeletedMedia(): this {
    this.addNestedCondition('media', 'every', { deletedAt: null });

    return this;
  }

  filterByAgentAccess(uuid: string): this {
    this.addNestedCondition('accesses', 'some', { agent: { uuid } });

    return this;
  }
}
