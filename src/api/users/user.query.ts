import type { EntityUpdateInput } from '@/api/entities/dto';
import type { Entity } from '@/api/entities/models';
import type {
  UserCreateInput,
  UserOrderByInput,
  UserUpdateInput,
  UserWhereInput,
  UserWhereUniqueInput,
} from '@/api/users/dto';
import type { UserSelect } from '@/api/users/models';
import type { AuthUser } from '@/shared/auth/models';
import { BaseQuery } from '@/shared/queries/base';
import type { QueryOptions } from '@/shared/types';

export class UserQuery extends BaseQuery<
  UserSelect['select'],
  UserWhereInput,
  UserWhereUniqueInput,
  UserOrderByInput[]
> {
  constructor(
    select: UserSelect['select'] | (keyof UserSelect['select'])[],
    where: UserWhereInput,
    user: AuthUser,
    options?: QueryOptions<UserOrderByInput[], UserWhereUniqueInput>,
  ) {
    super(select, where, user, options);

    this.filterByNonDeleted();
  }

  public selectEntity(fields: (keyof Entity)[]): this {
    this.buildDeepSelect('entity', fields);

    return this;
  }

  public filterByUnique(data: UserCreateInput | UserUpdateInput): this {
    this.or([
      (q) => q.filterByUsername(data.username),
      (q) => q.filterByEmail(data.email),
    ]);

    if (data.entity) this.filterByUniqueEntity(data.entity);

    return this;
  }

  private filterByUsername(username: string): this {
    this.addCondition({ username });

    return this;
  }

  private filterByEmail(email: string): this {
    this.addCondition({ email });

    return this;
  }

  private filterByUniqueEntity(data: EntityUpdateInput): this {
    this.or([
      (q) => q.filterByEntityEmail(data.email),
      (q) => q.filterByEntityPhone(data.phone),
    ]);

    return this;
  }

  private filterByEntityEmail(email: string): this {
    this.addCondition({ entity: { email } });

    return this;
  }

  private filterByEntityPhone(phone: string): this {
    this.addCondition({ entity: { phone } });

    return this;
  }
}
