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

// * Question: perhaps, include here selectUuid and filterByUuid?
// * Even if there's one table that doesn't have a uuid, is it still a good idea to have it in the base query builder?

/**
 * BaseQuery provides a foundational structure for building database queries
 * with selection, filtering, and sorting capabilities. This abstract class
 * is designed to be extended by specific model query classes, enabling them
 * to leverage a consistent query-building pattern.
 *
 * - Initialization: Configures initial query parameters (select, where, orderBy)
 *   using the provided configuration options or defaults to empty objects.
 * - Build Method: Assembles and returns the complete query object, combining
 *   select, where, and orderBy clauses for execution.
 * - Common Filter Methods: Includes filtering capabilities that are applicable
 *   across all models, such as excluding logically deleted records via the
 *   `filterByNonDeleted` method.
 *
 * This class supports method chaining to facilitate the fluent construction
 * of complex queries, ensuring a flexible and reusable query-building framework.
 */
export abstract class BaseQuery<
  TSelect,
  TWhereInput,
  TWhereUniqueInput,
  TOrderByInput,
> implements
    QueryBuilder<TSelect, TWhereInput, TWhereUniqueInput, TOrderByInput>
{
  public select?: TSelect;
  public where?: TWhereInput;
  public whereUnique?: TWhereUniqueInput;
  public orderBy?: TOrderByInput;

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

  protected addCondition(condition: TWhereInput): void {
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
}
