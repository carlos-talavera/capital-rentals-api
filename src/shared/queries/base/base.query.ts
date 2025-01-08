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

  private orMode: boolean = false;
  private andMode: boolean = false;
  private conditionalGroup: TWhereInput = {} as TWhereInput;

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

  public or(queries: ((q: this) => this)[]): void {
    this.beginOr();
    this.applyLogicalConditions('OR', queries);
    this.endOr();
  }

  public and(queries: ((q: this) => this)[]): void {
    this.beginAnd();
    this.applyLogicalConditions('AND', queries);
    this.endAnd();
  }

  protected filterByNonDeleted(): this {
    this.addCondition({ deletedAt: null } as any);

    return this;
  }

  protected addCondition(condition: TWhereInput): void {
    if (this.orMode || this.andMode) {
      this.conditionalGroup = {
        ...this.conditionalGroup,
        ...condition,
      };
      return;
    }

    this.where = {
      ...this.where,
      ...condition,
    };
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
    if (this.orMode || this.andMode) {
      updateNestedConditions(this.conditionalGroup, key1, key2, value);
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

  private beginOr(): this {
    if (this.orMode || this.andMode) {
      throw new Error('Nested clauses are not supported');
    }

    this.orMode = true;

    return this;
  }

  private endOr(): this {
    if (!this.orMode) {
      throw new Error(
        'Cannot end an or clause without a corresponding beginOr',
      );
    }

    this.orMode = false;

    return this;
  }

  private beginAnd(): this {
    if (this.orMode || this.andMode) {
      throw new Error('Nested clauses are not supported');
    }

    this.andMode = true;

    return this;
  }

  private endAnd(): this {
    if (!this.andMode) {
      throw new Error(
        'Cannot end an and clause without a corresponding beginAnd',
      );
    }

    this.andMode = false;

    return this;
  }

  private applyLogicalConditions(
    key: keyof BaseWhereInput<TWhereInput>,
    queries: ((q: this) => this)[],
  ): void {
    queries.forEach((query) => {
      query(this);
      this.where = deepMerge(this.where, {
        [key]: [this.conditionalGroup],
      } as TWhereInput);
      this.conditionalGroup = {} as TWhereInput;
    });
  }
}
