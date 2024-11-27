import { Injectable, Scope } from '@nestjs/common';
import { ParticipantAccessLevel, Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

/**
 * TransactionQuery provides methods for constructing and executing queries
 * related to the Transaction model. It supports:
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
export class TransactionQuery extends BaseQuery<
  Prisma.TransactionSelect,
  Prisma.TransactionWhereInput,
  Prisma.TransactionWhereUniqueInput,
  Prisma.TransactionOrderByWithRelationInput
> {
  selectUuid(): this {
    this.select = {
      ...this.select,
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

  filterByParticipantAccess(uuid: string): this {
    if (!this.where.participants) {
      this.where.participants = { some: {} };
    }

    this.where.participants.some = {
      ...this.where.participants.some,
      entity: {
        uuid,
      },
    };

    return this;
  }

  filterByParticipantAccessLevel(accessLevel: ParticipantAccessLevel): this {
    if (!this.where.participants) {
      this.where.participants = { some: {} };
    }

    this.where.participants.some = {
      ...this.where.participants.some,
      accessLevel,
    };

    return this;
  }
}
