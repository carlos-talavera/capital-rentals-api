import { Injectable, Scope } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

/**
 * ParticipantQuery facilitates constructing and executing queries for the Participant model.
 * It offers:
 *
 * - **Selection**: Choose specific fields and relationships. See `docs/queries/select-methods.md` for details.
 * - **Filtering**: Apply filters based on criteria like UUIDs, relationships, and statuses.
 * - **Sorting**: Order results by specified fields and directions.
 *
 * Supports a fluent API for method chaining to build complex queries efficiently.
 */
@Injectable({ scope: Scope.TRANSIENT })
export class ParticipantQuery extends BaseQuery<
  Prisma.ParticipantSelect,
  Prisma.ParticipantWhereInput,
  Prisma.ParticipantWhereUniqueInput,
  Prisma.ParticipantOrderByWithRelationInput
> {}
