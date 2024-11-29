import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';
import { Entity } from '../entities/models';

export class LeadInterestQuery extends BaseQuery<
  Prisma.EntityInterestSelect,
  Prisma.EntityInterestWhereInput,
  Prisma.EntityInterestWhereUniqueInput,
  Prisma.EntityInterestOrderByWithRelationInput
> {
  selectEntity(fields: (keyof Entity)[]): this {
    this.buildDeepSelect('entity', fields);
    return this;
  }
}
