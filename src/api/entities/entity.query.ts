import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';
import { Entity } from './models';

export class EntityQuery extends BaseQuery<
  Prisma.EntitySelect,
  Prisma.EntityWhereInput,
  Prisma.EntityWhereUniqueInput,
  Prisma.EntityOrderByWithRelationInput
> {
  selectCreatedBy(fields: (keyof Entity)[]): this {
    this.buildDeepSelect('createdBy', fields);

    return this;
  }

  filterByCreatedByUuid(uuid: string): this {
    this.addCondition({ createdBy: { uuid } });

    return this;
  }

  filterByNonDeleted(): this {
    super.filterByNonDeleted();

    if (this.select.connections) {
      this.filterByNonDeletedConnections();
    }

    return this;
  }

  filterByNonDeletedConnections(): this {
    if (!this.select.connections) {
      throw new Error('Connections are not requested');
    }
    this.addNestedCondition('connections', 'every', { deletedAt: null });

    return this;
  }
}
