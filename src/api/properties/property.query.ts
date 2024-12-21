import type { AgentWhereUniqueInput } from '@/api/agents/dto';
import type { Entity } from '@/api/entities/models';
import type {
  PropertyOrderByInput,
  PropertyWhereInput,
  PropertyWhereUniqueInput,
} from '@/api/properties/dto';
import type { PropertySelect } from '@/api/properties/models';
import type { AuthUser } from '@/shared/auth/models';
import { BaseQuery } from '@/shared/queries/base';
import type { QueryOptions } from '@/shared/types';

export class PropertyQuery extends BaseQuery<
  PropertySelect['select'],
  PropertyWhereInput,
  PropertyWhereUniqueInput,
  PropertyOrderByInput
> {
  constructor(
    select: PropertySelect['select'] | (keyof PropertySelect['select'])[],
    where: PropertyWhereInput,
    user: AuthUser,
    options?: QueryOptions<PropertyOrderByInput, PropertyWhereUniqueInput>,
  ) {
    super(select, where, user, options);

    this.filterByNonDeleted();

    if (this.where?.agency) {
      this.filterByAgentAccess(this.where.agency.connect);
      this.where.agency = undefined;
    } else {
      this.filterByAgentAccess(user.entity);
    }

    if (this.select.media) {
      this.filterByNonDeletedMedia();
    }
  }

  public selectOwner(fields: (keyof Entity)[]): this {
    this.buildDeepSelect('owner', fields);

    return this;
  }

  private filterByAgentAccess(where: AgentWhereUniqueInput): this {
    this.addNestedCondition('accesses', 'some', {
      agent: { uuid: where.uuid },
    });

    return this;
  }

  private filterByNonDeletedMedia(): this {
    this.addNestedCondition('media', 'every', { deletedAt: null });

    return this;
  }
}
