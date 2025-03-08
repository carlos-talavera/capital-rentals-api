import type { AgentWhereUniqueInput } from '@/api/agents/dto';
import type { Entity } from '@/api/entities/models';
import type {
  PropertyOrderByInput,
  PropertyWhereInput,
  PropertyWhereUniqueInput,
} from '@/api/properties/dto';
import type { PropertySelect } from '@/api/properties/models';
import type { Transaction } from '@/api/transactions/models';
import type { AuthUser } from '@/shared/auth/models';
import { BaseQuery } from '@/shared/queries/base';
import type { QueryOptions } from '@/shared/types';

export class PropertyQuery extends BaseQuery<
  PropertySelect['select'],
  PropertyWhereInput,
  PropertyWhereUniqueInput,
  PropertyOrderByInput[]
> {
  constructor(
    select: PropertySelect['select'] | (keyof PropertySelect['select'])[],
    where: PropertyWhereInput,
    user: AuthUser,
    options?: QueryOptions<PropertyOrderByInput[], PropertyWhereUniqueInput>,
  ) {
    super(select, where, user, options);

    this.filterByNonDeleted();

    if (user.agency) {
      this.filterByAgentAccess(user.agency);
    } else {
      this.filterByAgentAccess(user.entity);
    }

    if (this.select.media) {
      this.selectNonDeletedMedia();
    }

    if (this.select.folios) {
      this.selectNonDeletedFolios();
    }
  }

  public selectOwner(fields: (keyof Entity)[]): this {
    this.buildDeepSelect('owner', fields);

    return this;
  }

  public selectTransactions(fields: (keyof Transaction)[]): this {
    this.buildDeepSelect('transactions', fields);

    return this;
  }

  private filterByAgentAccess(where: AgentWhereUniqueInput): this {
    this.addNestedCondition('accesses', 'some', {
      agent: { uuid: where.uuid },
    });

    return this;
  }

  private selectNonDeletedMedia(): this {
    this.select.media.where = {
      deletedAt: null,
    };

    return this;
  }

  private selectNonDeletedFolios(): this {
    this.select.folios.where = {
      deletedAt: null,
    };

    return this;
  }
}
