import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BaseFilterService } from '../base';

@Injectable()
export class PropertyFilterService extends BaseFilterService<Prisma.PropertyWhereInput> {
  addNonDeletedMediaFilter(): this {
    this.filter = {
      ...this.filter,
      media: {
        every: {
          deletedAt: null,
        },
      },
    };

    return this;
  }

  addAgentAccessFilter(uuid: string): this {
    this.filter = {
      ...this.filter,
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
}
