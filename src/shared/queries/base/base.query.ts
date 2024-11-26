interface QueryBuilder<TSelect, TWhereInput, TOrderByInput> {
  select: TSelect;
  where: TWhereInput;
  orderBy?: TOrderByInput;
  build(): {
    select: TSelect;
    where: TWhereInput;
    orderBy: TOrderByInput;
  };
  filterByNonDeleted(): this;
}

export abstract class BaseQuery<TSelect, TWhereInput, TOrderByInput>
  implements QueryBuilder<TSelect, TWhereInput, TOrderByInput>
{
  constructor(
    public select: TSelect,
    public where: TWhereInput,
    public orderBy?: TOrderByInput,
  ) {}

  build(): {
    select: TSelect;
    where: TWhereInput;
    orderBy: TOrderByInput;
  } {
    return { select: this.select, where: this.where, orderBy: this.orderBy };
  }

  filterByNonDeleted(): this {
    this.where = {
      ...this.where,
      deletedAt: null,
    };

    return this;
  }
}
