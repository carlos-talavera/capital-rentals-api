import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

@Injectable()
export class EntityQuery extends BaseQuery<
  Prisma.EntitySelect,
  Prisma.EntityWhereInput,
  Prisma.EntityOrderByWithRelationInput
> {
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
