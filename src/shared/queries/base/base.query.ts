import { QueryConfig } from 'src/shared/types';

interface QueryBuilder<TSelect, TWhereInput, TWhereUniqueInput, TOrderByInput> {
  build(): {
    select: TSelect;
    where: TWhereInput;
    whereUnique: TWhereUniqueInput;
    orderBy: TOrderByInput;
  };
  filterByNonDeleted(): this;
}

type BaseWhereInput<T> = {
  AND?: T | T[];
  OR?: T[];
};

// * Question: perhaps, include here selectUuid and filterByUuid?
// * Even if there's one table that doesn't have a uuid, is it still a good idea to have it in the base query builder?

/**
 * BaseQuery is an abstract class for building database queries with features like
 * selection, filtering, grouping, and sorting. Extend this class to create specific
 * model queries using a consistent query-building pattern.
 *
 * Features:
 * - **Initialization**: Sets up query parameters (`select`, `where`, `orderBy`) with defaults.
 * - **Build Method**: Combines clauses into a complete query object.
 * - **Filtering**: Provides common filters, e.g., `filterByNonDeleted`.
 * - **Logical Grouping**: Supports `OR` and `AND` conditions with methods like `beginOr` and `endAnd`.
 * - **Method Chaining**: Enables fluent construction of complex queries.
 *
 * Error Handling:
 * - Prevents nested logical clauses for simplicity.
 * - Throws descriptive errors for misuse of logical operations.
 */
export abstract class BaseQuery<
  TSelect,
  TWhereInput extends BaseWhereInput<TWhereInput>,
  TWhereUniqueInput,
  TOrderByInput,
> implements
    QueryBuilder<TSelect, TWhereInput, TWhereUniqueInput, TOrderByInput>
{
  public select?: TSelect;
  public where?: TWhereInput;
  public whereUnique?: TWhereUniqueInput;
  public orderBy?: TOrderByInput;

  private orMode: boolean = false;
  private andMode: boolean = false;
  private conditionalGroups: TWhereInput[] = [];

  constructor(
    options: QueryConfig<
      TSelect,
      TWhereInput,
      TWhereUniqueInput,
      TOrderByInput
    > = {},
  ) {
    this.select = options.select || ({} as TSelect);
    this.where = options.where || ({} as TWhereInput);
    this.whereUnique = options.whereUnique || ({} as TWhereUniqueInput);
    this.orderBy = options.orderBy || ({} as TOrderByInput);
  }

  build(): {
    select: TSelect;
    where: TWhereInput;
    whereUnique: TWhereUniqueInput;
    orderBy: TOrderByInput;
  } {
    return {
      select: this.select,
      where: this.where,
      whereUnique: this.whereUnique,
      orderBy: this.orderBy,
    };
  }

  filterByNonDeleted(): this {
    this.where = {
      ...this.where,
      deletedAt: null,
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
}
