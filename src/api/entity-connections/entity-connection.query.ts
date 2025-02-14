import type { EntityWhereUniqueInput } from '@/api/entities/dto';
import type { Entity } from '@/api/entities/models';
import type {
  EntityConnectionOrderByInput,
  EntityConnectionWhereInput,
  EntityConnectionWhereUniqueInput,
} from '@/api/entity-connections/dto';
import type { EntityConnectionSelect } from '@/api/entity-connections/models';
import type { AuthUser } from '@/shared/auth/models';
import { BaseQuery } from '@/shared/queries/base';
import type { QueryOptions } from '@/shared/types';
import { ConnectionType, InviteStatus } from '@prisma/client';

export class EntityConnectionQuery extends BaseQuery<
  EntityConnectionSelect['select'],
  EntityConnectionWhereInput,
  EntityConnectionWhereUniqueInput,
  EntityConnectionOrderByInput[]
> {
  constructor(
    select:
      | EntityConnectionSelect['select']
      | (keyof EntityConnectionSelect['select'])[],
    where: EntityConnectionWhereInput,
    user: AuthUser,
    options?: QueryOptions<
      EntityConnectionOrderByInput[],
      EntityConnectionWhereUniqueInput
    >,
  ) {
    super(select, where, user, options);

    if (user.agency) {
      this.filterByEntityOrEntityOf(user.agency);
    } else {
      this.filterByEntityOrEntityOf(user.entity);
    }

    this.filterByNonDeleted();
  }

  public selectEntity(fields: (keyof Entity)[]): this {
    this.buildDeepSelect('entity', fields);

    return this;
  }

  public selectEntityOf(fields: (keyof Entity)[]): this {
    this.buildDeepSelect('entityOf', fields);

    return this;
  }

  public filterByActive(): this {
    this.addCondition({ status: InviteStatus.ACCEPTED });

    return this;
  }

  public filterByEmployment(): this {
    this.addCondition({ type: ConnectionType.EMPLOYMENT });

    return this;
  }

  public filterByPartnership(): this {
    this.addCondition({ type: ConnectionType.PARTNERSHIP });

    return this;
  }

  private filterByEntity(where: EntityWhereUniqueInput): this {
    this.addCondition({ entity: { uuid: where.uuid } });

    return this;
  }

  private filterByEntityOf(where: EntityWhereUniqueInput): this {
    this.addCondition({ entityOf: { uuid: where.uuid } });

    return this;
  }

  private filterByEntityOrEntityOf(where: EntityWhereUniqueInput): this {
    this.and([
      (q) =>
        q.or([
          (q) => q.filterByEntity(where),
          (q) => q.filterByEntityOf(where),
        ]),
    ]);

    return this;
  }
}
