import { Injectable, Scope } from '@nestjs/common';
import { InviteStatus, Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

/**
 * PropertyAccessQuery facilitates constructing and executing queries for the PropertyAccess model.
 * It offers:
 *
 * - **Selection**: Choose specific fields and relationships. See `docs/queries/select-methods.md` for details.
 * - **Filtering**: Apply filters based on criteria like UUIDs, relationships, and statuses.
 * - **Sorting**: Order results by specified fields and directions.
 *
 * Supports a fluent API for method chaining to build complex queries efficiently.
 */
@Injectable({ scope: Scope.TRANSIENT })
export class PropertyAccessQuery extends BaseQuery<
  Prisma.PropertyAccessSelect,
  Prisma.PropertyAccessWhereInput,
  Prisma.PropertyAccessWhereUniqueInput,
  Prisma.PropertyAccessOrderByWithRelationInput
> {
  selectUuid(): this {
    this.select = {
      ...this.select,
      uuid: true,
    };

    return this;
  }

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

  filterByAgentCreatedByUuid(uuid: string): this {
    this.addNestedCondition('agent', 'createdBy', { uuid });

    return this;
  }
}
