import { Injectable, Scope } from '@nestjs/common';
import { InviteStatus, Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

/**
 * PropertyQuery provides methods for constructing and executing queries
 * related to the Property model. It supports:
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

    this.where = {
      ...this.where,
      uuid,
    };

    return this;
  }

  filterByNonDeletedMedia(): this {
    this.where = {
      ...this.where,
      media: {
        every: {
          deletedAt: null,
        },
      },
    };

    return this;
  }

  filterByAgentAccess(uuid: string): this {
    this.where = {
      ...this.where,
      accesses: {
        some: {
          agent: {
            uuid,
          },
        },
      },
    };

    return this;
  }

  filterByAgentInviteStatus(status: InviteStatus): this {
    this.where = {
      ...this.where,
      accesses: {
        some: {
          status,
        },
      },
    };

    return this;
  }
}
