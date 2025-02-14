import type { AuthUser } from '@/shared/auth/models';
import type {
  BaseWhereInput,
  FieldKeys,
  ModelSelect,
  PathToResolvedType,
  QueryData,
  QueryOptions,
  UniqueQueryData,
} from '@/shared/types';
import {
  convertFieldsToSelect,
  deepMerge,
  OrderByArg,
  updateNestedConditions,
} from '@/shared/utils';

export abstract class BaseQuery<
  TSelect,
  TWhereInput extends BaseWhereInput<TWhereInput>,
  TWhereUniqueInput,
  TOrderByInput extends Array<Record<string, any>>,
> {
  public select: TSelect;
  public where: TWhereInput;
  protected user: AuthUser;
  public options?: QueryOptions<TOrderByInput, TWhereUniqueInput>;

  private groupStack: Array<{
    operator: 'AND' | 'OR';
    conditions: TWhereInput[];
  }> = [];

  constructor(
    select: TSelect | (keyof TSelect)[],
    where: TWhereInput,
    user: AuthUser,
    options?: QueryOptions<TOrderByInput, TWhereUniqueInput>,
  ) {
    this.initializeSelect(select);
    this.where = where;
    this.user = user;
    this.options = options || {};
  }

  public build(): QueryData<
    TSelect,
    TWhereInput,
    TWhereUniqueInput,
    TOrderByInput
  > {
    return {
      select: this.select,
      where: this.where,
      orderBy: this.options?.orderBy,
      cursor: this.options?.cursor,
      take: this.options?.take,
      skip: this.options?.skip,
    };
  }

  public buildUnique(): UniqueQueryData<TSelect, TWhereUniqueInput> {
    return {
      select: this.select,
      where: this.where as any as TWhereUniqueInput,
    };
  }

  public sortByLatest(): this {
    this.addOrderBy('createdAt' as any, OrderByArg.DESC);
    return this;
  }

  public sortByOldest(): this {
    this.addOrderBy('createdAt' as any, OrderByArg.ASC);
    return this;
  }

  public or(queries: ((q: this) => this)[]): this {
    this.groupStack.push({ operator: 'OR', conditions: [] });
    queries.forEach((query) => {
      query(this);
    });
    const group = this.groupStack.pop();
    if (group) {
      const condition = { OR: group.conditions } as TWhereInput;
      this.addCondition(condition);
    }
    return this;
  }

  public and(queries: ((q: this) => this)[]): this {
    this.groupStack.push({ operator: 'AND', conditions: [] });
    queries.forEach((query) => {
      query(this);
    });

    const group = this.groupStack.pop();

    if (group) {
      const condition = { AND: group.conditions } as TWhereInput;
      this.addCondition(condition);
    }

    return this;
  }

  protected filterByNonDeleted(): this {
    this.addCondition({ deletedAt: null } as any);
    return this;
  }

  protected addCondition(condition: TWhereInput): void {
    if (this.groupStack.length > 0) {
      this.groupStack[this.groupStack.length - 1].conditions.push(condition);
    } else {
      this.where = deepMerge(this.where, condition);
    }
  }

  protected addOrderBy(key: keyof TSelect, orderBy: OrderByArg): void {
    if (!Array.isArray(this.options.orderBy)) {
      this.options.orderBy = this.options.orderBy
        ? [this.options.orderBy]
        : ([] as any);
    }
    this.options.orderBy.push({ [key]: orderBy });
  }

  protected addNestedCondition<
    K1 extends keyof TWhereInput,
    K2 extends keyof TWhereInput[K1],
    V extends TWhereInput[K1][K2],
  >(key1: K1, key2: K2, value: V): void {
    if (this.groupStack.length > 0) {
      const currentGroup = this.groupStack[this.groupStack.length - 1];
      let lastCondition =
        currentGroup.conditions[currentGroup.conditions.length - 1];
      if (!lastCondition || typeof lastCondition !== 'object') {
        lastCondition = {} as TWhereInput;
        currentGroup.conditions.push(lastCondition);
      }
      updateNestedConditions(lastCondition, key1, key2, value);
      return;
    }
    updateNestedConditions(this.where, key1, key2, value);
  }

  protected buildDeepSelect<P extends ModelSelect>(
    path: P,
    fields: Array<FieldKeys<PathToResolvedType<P>>>,
  ): void {
    const keys = path.split('.');
    let nestedSelect: any = convertFieldsToSelect(fields);

    for (let i = keys.length - 1; i >= 0; i--) {
      const key = keys[i];
      nestedSelect = { [key]: { select: nestedSelect } };
    }

    this.select = deepMerge(this.select, nestedSelect);
  }

  private initializeSelect(fields: TSelect | (keyof TSelect)[]): void {
    if (!this.select) {
      this.select = {} as TSelect;
    }

    if (Array.isArray(fields)) {
      this.select = convertFieldsToSelect(fields);
      return;
    }

    this.select = {
      ...this.select,
      ...fields,
    };
  }
}
