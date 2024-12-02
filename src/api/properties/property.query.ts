import { ConflictException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

export class PropertyQuery extends BaseQuery<
  Prisma.PropertySelect,
  Prisma.PropertyWhereInput,
  Prisma.PropertyWhereUniqueInput,
  Prisma.PropertyOrderByWithRelationInput
> {
  filterByNonDeleted(): this {
    super.filterByNonDeleted();

    if (this.select.media) {
      this.filterByNonDeletedMedia();
    }

    return this;
  }

  filterByNonDeletedMedia(): this {
    if (!this.select.media) {
      throw new ConflictException('Media is not requested');
    }
    this.addNestedCondition('media', 'every', { deletedAt: null });

    return this;
  }

  filterByAgentAccessUuid(uuid: string): this {
    this.addNestedCondition('accesses', 'some', { agent: { uuid } });

    return this;
  }
}
