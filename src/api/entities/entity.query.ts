import type { Address } from '@/api/addresses/models';
import type {
  EntityCreateInput,
  EntityOrderByInput,
  EntityUpdateInput,
  EntityWhereInput,
  EntityWhereUniqueInput,
} from '@/api/entities/dto';
import type { EntitySelect } from '@/api/entities/models';
import type { AuthUser } from '@/shared/auth/models';
import { BaseQuery } from '@/shared/queries/base';
import type { QueryOptions } from '@/shared/types';
import { EntityType } from '@prisma/client';

export class EntityQuery extends BaseQuery<
  EntitySelect['select'],
  EntityWhereInput,
  EntityWhereUniqueInput,
  EntityOrderByInput[]
> {
  constructor(
    select: EntitySelect['select'] | (keyof EntitySelect['select'])[],
    where: EntityWhereInput,
    user: AuthUser,
    options?: QueryOptions<EntityOrderByInput[], EntityWhereUniqueInput>,
  ) {
    super(select, where, user, options);

    if (options?.bypassDefaultFilters) {
      return;
    }

    this.filterByNonDeleted();

    if (user.agency) {
      this.filterByCreatedBy(user.agency);
    } else {
      this.filterByCreatedBy(user.entity);
    }

    if (this.select.interests) {
      this.filterByNonDeletedInterests();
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

  public selectAddress(fields: (keyof Address)[]): this {
    this.buildDeepSelect('address', fields);

    return this;
  }

  public filterByLeadType(): this {
    this.addCondition({ type: EntityType.LEAD });

    return this;
  }

  public filterByPropertyOwnerType(): this {
    this.addCondition({ type: EntityType.OWNER });

    return this;
  }

  public filterByUnique(data: EntityCreateInput | EntityUpdateInput): this {
    this.or([
      (q) => q.filterByEmail(data.email),
      (q) => q.filterByPhone(data.phone),
    ]);

    return this;
  }

  private filterByEmail(email: string): this {
    this.addCondition({ email });

    return this;
  }

  private filterByPhone(phone: string): this {
    this.addCondition({ phone });

    return this;
  }

  private filterByCreatedBy(where: EntityWhereUniqueInput): this {
    this.addCondition({ createdBy: { uuid: where.uuid } });

    return this;
  }

  private filterByNonDeletedInterests(): this {
    this.select.interests.where = {
      deletedAt: null,
    };

    return this;
  }

  private filterByNonDeletedConnections(): this {
    this.select.connections.where = {
      deletedAt: null,
    };

    return this;
  }

  private filterByNonDeletedConnectionOf(): this {
    this.select.connectionOf.where = {
      deletedAt: null,
    };

    return this;
  }

  private filterByNonDeletedEntities(): this {
    this.select.entities.where = {
      deletedAt: null,
    };

    return this;
  }
}
