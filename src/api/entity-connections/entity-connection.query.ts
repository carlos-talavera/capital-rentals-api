import { ConnectionType, InviteStatus } from '@prisma/client';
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

    if (this.where.agency) {
      this.filterByEntityOrEntityOf(this.where.agency.connect.uuid);
    } else {
      this.filterByEntityOrEntityOf(user.entity.uuid);
    }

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

  filterByActive(): this {
    this.addCondition({ status: InviteStatus.ACCEPTED });

    return this;
  }

  filterByEmployment(): this {
    this.addCondition({ type: ConnectionType.EMPLOYMENT });

    return this;
  }

  filterByPartnership(): this {
    this.addCondition({ type: ConnectionType.PARTNERSHIP });

    return this;
  }

  private filterByEntity(uuid: string): this {
    this.addCondition({ entity: { uuid } });

    return this;
  }

  private filterByEntityOf(uuid: string): this {
    this.addCondition({ entityOf: { uuid } });

    return this;
  }

  private filterByEntityOrEntityOf(uuid: string): this {
    this.or([(q) => q.filterByEntity(uuid), (q) => q.filterByEntityOf(uuid)]);

    return this;
  }
}
