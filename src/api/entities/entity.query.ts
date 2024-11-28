import { Injectable, Scope } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

@Injectable({ scope: Scope.TRANSIENT })
export class EntityQuery extends BaseQuery<
  Prisma.EntitySelect,
  Prisma.EntityWhereInput,
  Prisma.EntityWhereUniqueInput,
  Prisma.EntityOrderByWithRelationInput
> {
  selectType(): this {
    this.select = {
      ...this.select,
      type: true,
    };

    return this;
  }

  selectCreatedByUuid(): this {
    if (!this.select.createdBy || typeof this.select.createdBy !== 'object') {
      this.select.createdBy = { select: {} };
    }

    this.select.createdBy.select = {
      ...this.select.createdBy.select,
      uuid: true,
    };

    return this;
  }

  filterByUuid(uuid: string): this {
    this.whereUnique = {
      uuid,
    };

    this.addCondition({ uuid });

    return this;
  }

  filterByNonDeletedConnections(): this {
    this.addNestedCondition('connections', 'every', { deletedAt: null });

    return this;
  }
}
