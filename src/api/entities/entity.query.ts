import { Injectable, Scope } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

/**
 * EntityQuery provides methods for constructing and executing queries
 * related to the Entity model. It supports:
 *
 * - Select Methods: Initialize and refine nested selection structures
 *   to include specific fields and relationships. For detailed patterns and examples, see:
 *   docs/queries/select-methods.md
 * - Filter Methods: Apply various filters to narrow down query results
 *   based on different criteria such as UUIDs, relationships, and statuses.
 * - Sort Methods: Order query results by specified fields and directions.
 *
 * This class leverages a fluent API to allow method chaining for building
 * complex queries efficiently.
 */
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

    this.where = {
      ...this.where,
      uuid,
    };

    return this;
  }

  filterByNonDeletedConnections(): this {
    this.where = {
      ...this.where,
      connections: {
        every: {
          deletedAt: null,
        },
      },
    };

    return this;
  }
}
