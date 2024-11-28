import { Injectable, Scope } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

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
