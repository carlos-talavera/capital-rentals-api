import { EntityType } from '@prisma/client';
import { AuthUser } from 'src/shared/auth/models';
import { BaseQuery } from 'src/shared/queries/base';
import { QueryOptions } from 'src/shared/types';
import {
  TransactionOrderByInput,
  TransactionWhereUniqueInput,
} from '../transactions/dto';
import {
  EntityOrderByInput,
  EntityWhereInput,
  EntityWhereUniqueInput,
} from './dto';
import { EntitySelect } from './models';

export class EntityQuery extends BaseQuery<
  EntitySelect['select'],
  EntityWhereInput,
  EntityWhereUniqueInput,
  EntityOrderByInput
> {
  constructor(
    select: EntitySelect['select'] | (keyof EntitySelect['select'])[],
    where: EntityWhereInput,
    user: AuthUser,
    options?: QueryOptions<
      TransactionOrderByInput,
      TransactionWhereUniqueInput
    >,
  ) {
    super(select, where, user, options);

    if (options?.bypassDefaultFilters) {
      return;
    }

    this.filterByNonDeleted();

    if (this.where.agency) {
      this.filterByCreatedBy(this.where.agency.connect.uuid);
    } else {
      this.filterByCreatedBy(user.entity.uuid);
    }

    if (this.select.connections) {
      this.filterByNonDeletedConnections();
    }

    if (this.select.entities) {
      this.filterByNonDeletedEntities();
    }

    if (this.select.connectionOf) {
      this.filterByNonDeletedConnectionOf();
    }
  }

  filterByType(type: EntityType): this {
    this.addCondition({ type });

    return this;
  }

  private filterByCreatedBy(uuid: string): this {
    this.addCondition({ createdBy: { uuid } });

    return this;
  }

  private filterByNonDeletedConnections(): this {
    this.addNestedCondition('connections', 'every', { deletedAt: null });

    return this;
  }

  private filterByNonDeletedConnectionOf(): this {
    this.addNestedCondition('connectionOf', 'every', { deletedAt: null });

    return this;
  }

  private filterByNonDeletedEntities(): this {
    this.addNestedCondition('entities', 'every', { deletedAt: null });

    return this;
  }
}
