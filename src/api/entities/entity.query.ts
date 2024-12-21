import type {
  EntityCreateInput,
  EntityOrderByInput,
  EntityWhereInput,
  EntityWhereUniqueInput,
} from '@/api/entities/dto';
import type { EntitySelect } from '@/api/entities/models';
import type {
  TransactionOrderByInput,
  TransactionWhereUniqueInput,
} from '@/api/transactions/dto';
import type { AuthUser } from '@/shared/auth/models';
import { BaseQuery } from '@/shared/queries/base';
import type { QueryOptions } from '@/shared/types';
import { EntityType } from '@prisma/client';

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

    if (this.where?.agency) {
      this.filterByCreatedBy(this.where.agency.connect);
      this.where.agency = undefined;
    } else {
      this.filterByCreatedBy(user.entity);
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

  public filterByLeadType(): this {
    this.addCondition({ type: EntityType.LEAD });

    return this;
  }

  public filterByPropertyOwnerType(): this {
    this.addCondition({ type: EntityType.OWNER });

    return this;
  }

  public filterByUniqueForCreation(data: EntityCreateInput): this {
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
