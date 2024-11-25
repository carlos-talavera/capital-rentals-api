interface FilterBuilder<T> {
  buildFilter(): T;
  addExtraFilters(filters: T): this;
  addNonDeletedFilter(): this;
}

export abstract class BaseFilterService<T> implements FilterBuilder<T> {
  protected filter: T = {} as T;

  buildFilter(): T {
    const builtFilter = this.filter;
    this.filter = {} as T;
    return builtFilter;
  }

  addExtraFilters(filters: T): this {
    this.filter = {
      ...this.filter,
      ...filters,
    };

    return this;
  }

  addNonDeletedFilter(): this {
    this.filter = {
      ...this.filter,
      deletedAt: null,
    };

    return this;
  }
}
