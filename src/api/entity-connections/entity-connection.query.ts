import { EntityType } from '@prisma/client';
import { AuthUser } from 'src/shared/auth/models';
import { BaseQuery } from 'src/shared/queries/base';
import { QueryOptions } from 'src/shared/types';
import { Entity } from '../entities/models';
import {
  EntityConnectionOrderByInput,
  EntityConnectionWhereInput,
  EntityConnectionWhereUniqueInput,
} from './dto';
import { EntityConnectionSelect } from './models';

export class EntityConnectionQuery extends BaseQuery<
  EntityConnectionSelect['select'],
  EntityConnectionWhereInput,
  EntityConnectionWhereUniqueInput,
  EntityConnectionOrderByInput
> {
  constructor(
    select:
      | EntityConnectionSelect['select']
      | (keyof EntityConnectionSelect['select'])[],
    where: EntityConnectionWhereInput,
    user: AuthUser,
    options?: QueryOptions<
      EntityConnectionOrderByInput,
      EntityConnectionWhereUniqueInput
    >,
  ) {
    super(select, where, user, options);

    this.filterByNonDeleted();
  }

  selectEntity(fields: (keyof Entity)[]): this {
    this.buildDeepSelect('entity', fields);

    return this;
  }

  selectEntityOf(fields: (keyof Entity)[]): this {
    this.buildDeepSelect('entityOf', fields);

    return this;
  }

  filterByEntity(uuid: string): this {
    this.addCondition({ entity: { uuid } });

    return this;
  }

  filterByEntityOf(uuid: string): this {
    this.addCondition({ entityOf: { uuid } });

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
