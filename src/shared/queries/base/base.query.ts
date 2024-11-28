interface QueryOperations<
  TSelect,
  TWhereInput,
  TWhereUniqueInput,
  TOrderByInput,
> {
  build(): QueryData<TSelect, TWhereInput, TWhereUniqueInput, TOrderByInput>;
  buildUnique(): UniqueQueryData<TSelect, TWhereUniqueInput>;
  filterByNonDeleted(): this;
  filterByUuid(uuid: string): this;
  beginOr(): this;
  endOr(): this;
  beginAnd(): this;
  endAnd(): this;
  markConditionalGroupBoundary(): this;
}

type QueryData<TSelect, TWhereInput, TWhereUniqueInput, TOrderByInput> = {
  select: TSelect;
  where: TWhereInput;
  orderBy?: TOrderByInput;
  cursor?: TWhereUniqueInput;
  take?: number;
  skip?: number;
};

type UniqueQueryData<TSelect, TWhereUniqueInput> = {
  select: TSelect;
  where: TWhereUniqueInput;
};

type QueryOptions<TOrderByInput, TWhereUniqueInput> = {
  orderBy?: TOrderByInput;
  cursor?: TWhereUniqueInput;
  take?: number;
  skip?: number;
};

type BaseWhereInput<T> = {
  AND?: T | T[];
  OR?: T[];
};

export abstract class BaseQuery<
  TSelect,
  TWhereInput extends BaseWhereInput<TWhereInput>,
  TWhereUniqueInput,
  TOrderByInput,
> implements
    QueryOperations<TSelect, TWhereInput, TWhereUniqueInput, TOrderByInput>
{
  public select: TSelect;
  public where: TWhereInput;
  public options?: QueryOptions<TOrderByInput, TWhereUniqueInput>;

  private orMode: boolean = false;
  private andMode: boolean = false;
  private conditionalGroups: TWhereInput[] = [];

  constructor(
    select: TSelect | (keyof TSelect)[],
    where: TWhereInput,
    options?: QueryOptions<TOrderByInput, TWhereUniqueInput>,
  ) {
    this.addSelect(select);
    this.where = where;
    this.options = options;
  }

  build(): QueryData<TSelect, TWhereInput, TWhereUniqueInput, TOrderByInput> {
    return {
      select: this.select,
      where: this.where,
      ...this.options,
    };
  }

  buildUnique(): UniqueQueryData<TSelect, TWhereUniqueInput> {
    return {
      select: this.select,
      where: this.where as any as TWhereUniqueInput,
    };
  }

  filterByNonDeleted(): this {
    this.where = {
      ...this.where,
      deletedAt: null,
    };

    return this;
  }

  filterByUuid(uuid: string): this {
    this.where = {
      ...this.where,
      uuid,
    };

    return this;
  }

  beginOr(): this {
    if (this.orMode || this.andMode) {
      throw new Error('Nested clauses are not supported');
    }

    this.orMode = true;

    return this;
  }

  endOr(): this {
    if (!this.orMode) {
      throw new Error(
        'Cannot end an or clause without a corresponding beginOr',
      );
    }

    this.orMode = false;
    this.conditionalGroups = [];
    this.addLogicalConditions('OR');

    return this;
  }

  beginAnd(): this {
    if (this.orMode || this.andMode) {
      throw new Error('Nested clauses are not supported');
    }

    this.andMode = true;

    return this;
  }

  endAnd(): this {
    if (!this.andMode) {
      throw new Error(
        'Cannot end an and clause without a corresponding beginAnd',
      );
    }

    this.andMode = false;
    this.conditionalGroups = [];
    this.addLogicalConditions('AND');

    return this;
  }

  markConditionalGroupBoundary(): this {
    if (!this.orMode && !this.andMode) {
      throw new Error('Cannot start a group without a conditional');
    }

    this.conditionalGroups.push({} as TWhereInput);

    return this;
  }

  protected addCondition(condition: TWhereInput): void {
    if (this.conditionalGroups.length > 0) {
      const lastGroup =
        this.conditionalGroups[this.conditionalGroups.length - 1];
      this.conditionalGroups[this.conditionalGroups.length - 1] = {
        ...lastGroup,
        ...condition,
      };

      return;
    }

    this.where = {
      ...this.where,
      ...condition,
    };
  }

  // TODO: add support for OR and AND in nested conditions
  protected addNestedCondition<
    K1 extends keyof TWhereInput,
    K2 extends keyof TWhereInput[K1],
  >(key1: K1, key2: K2, value: TWhereInput[K1][K2]): void {
    if (!this.where[key1] || typeof this.where[key1] !== 'object') {
      this.where[key1] = {} as TWhereInput[K1];
    }

    if (!this.where[key1][key2] || typeof this.where[key1][key2] !== 'object') {
      this.where[key1][key2] = {} as TWhereInput[K1][K2];
    }

    this.where[key1][key2] = {
      ...this.where[key1][key2],
      ...value,
    };
  }

  private addLogicalConditions(key: keyof BaseWhereInput<TWhereInput>): void {
    let existingConditions = this.where[key] || [];

    if (!Array.isArray(existingConditions)) {
      existingConditions = [existingConditions];
    }

    this.where = {
      ...this.where,
      [key]: [...existingConditions, ...this.conditionalGroups],
    };
  }

  private addSelect(fields: TSelect | (keyof TSelect)[]): void {
    if (!this.select) this.select = {} as TSelect;

    if (Array.isArray(fields)) {
      this.select = fields.reduce((acc, key) => {
        (acc as Record<string, boolean>)[key as string] = true;
        return acc;
      }, this.select);

      return;
    }

    this.select = {
      ...this.select,
      ...fields,
    };
  }
}
