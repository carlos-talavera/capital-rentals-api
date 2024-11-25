import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BaseFilterService } from '../base';

@Injectable()
export class EntityFilterService extends BaseFilterService<Prisma.EntityWhereInput> {
  addNonDeletedConnectionsFilter(): this {
    this.filter = {
      ...this.filter,
      connections: {
        every: {
          deletedAt: null,
        },
      },
    };

    return this;
  }
}
