import { EntityType, Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';
import { Entity } from '../entities/models';

export class EntityConnectionQuery extends BaseQuery<
  Prisma.EntityConnectionSelect,
  Prisma.EntityConnectionWhereInput,
  Prisma.EntityConnectionWhereUniqueInput,
  Prisma.EntityConnectionOrderByWithRelationInput
> {
  selectEntityOf(fields: (keyof Entity)[]): this {
    this.buildDeepSelect('entityOf', fields);

    return this;
  }

  filterByEntityUuid(uuid: string): this {
    this.addCondition({ entity: { uuid } });

    return this;
  }

  filterByEntityType(type: EntityType): this {
    this.addCondition({ entity: { type } });

    return this;
  }

  filterByEntityOfType(type: EntityType): this {
    this.addCondition({ entityOf: { type } });

    return this;
  }
}
