import { Injectable, Scope } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

/**
 * LeadInterestQuery facilitates constructing and executing queries for the LeadInterest model.
 * It offers:
 *
 * - **Selection**: Choose specific fields and relationships. See `docs/queries/select-methods.md` for details.
 * - **Filtering**: Apply filters based on criteria like UUIDs, relationships, and statuses.
 * - **Sorting**: Order results by specified fields and directions.
 *
 * Supports a fluent API for method chaining to build complex queries efficiently.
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

    this.addCondition({ uuid });

    return this;
  }
}
