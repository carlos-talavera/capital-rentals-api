import { Injectable, Scope } from '@nestjs/common';
import { InviteStatus, Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

@Injectable({ scope: Scope.TRANSIENT })
export class PropertyQuery extends BaseQuery<
  Prisma.PropertySelect,
  Prisma.PropertyWhereInput,
  Prisma.PropertyOrderByWithRelationInput
> {
  filterByUuid(uuid: string): this {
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
