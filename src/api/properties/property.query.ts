import { Injectable, Scope } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

/**
 * PropertyQuery facilitates constructing and executing queries for the Property model.
 * It offers:
 *
 * - **Selection**: Choose specific fields and relationships. See `docs/queries/select-methods.md` for details.
 * - **Filtering**: Apply filters based on criteria like UUIDs, relationships, and statuses.
 * - **Sorting**: Order results by specified fields and directions.
 *
 * Supports a fluent API for method chaining to build complex queries efficiently.
 */
@Injectable({ scope: Scope.TRANSIENT })
export class PropertyQuery extends BaseQuery<
  Prisma.PropertySelect,
  Prisma.PropertyWhereInput,
  Prisma.PropertyWhereUniqueInput,
  Prisma.PropertyOrderByWithRelationInput
> {
  selectUuid(): this {
    this.select = {
      ...this.select,
      uuid: true,
    };

    return this;
  }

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

  filterByUuid(uuid: string): this {
    this.whereUnique = {
      uuid,
    };

    this.addCondition({ uuid });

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
