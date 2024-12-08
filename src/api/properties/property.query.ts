import { AuthUser } from 'src/shared/auth/models';
import { BaseQuery } from 'src/shared/queries/base';
import { QueryOptions } from 'src/shared/types';
import { AgentWhereUniqueInput } from '../agents/dto';
import { Entity } from '../entities/models';
import {
  PropertyOrderByInput,
  PropertyWhereInput,
  PropertyWhereUniqueInput,
} from './dto';
import { PropertySelect } from './models';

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

    if (this.where.agency) {
      this.filterByAgentAccess(this.where.agency.connect);
    } else {
      this.filterByAgentAccess(user.entity);
    }

    if (this.select.media) {
      this.filterByNonDeletedMedia();
    }
  }

  selectOwner(fields: (keyof Entity)[]): this {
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
