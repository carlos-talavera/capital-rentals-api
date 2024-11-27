import { Injectable, Scope } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

/**
 * LeadInterestQuery provides methods for constructing and executing queries
 * related to the LeadInterest model. It supports:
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
export class LeadInterestQuery extends BaseQuery<
  Prisma.EntityInterestSelect,
  Prisma.EntityInterestWhereInput,
  Prisma.EntityInterestWhereUniqueInput,
  Prisma.EntityInterestOrderByWithRelationInput
> {
  selectEntityUuid(): this {
    if (!this.select.entity || typeof this.select.entity !== 'object') {
      this.select.entity = { select: {} };
    }

    this.select.entity.select = {
      ...this.select.entity.select,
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
}
