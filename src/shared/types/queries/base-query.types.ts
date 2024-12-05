export interface QueryOperations<
  TSelect,
  TWhereInput,
  TWhereUniqueInput,
  TOrderByInput,
> {
  build(): QueryData<TSelect, TWhereInput, TWhereUniqueInput, TOrderByInput>;
  buildUnique(): UniqueQueryData<TSelect, TWhereUniqueInput>;
  filterByUuid(uuid: string): this;
  or(queries: ((q: this) => this)[]): void;
  and(queries: ((q: this) => this)[]): void;
}

export type QueryData<TSelect, TWhereInput, TWhereUniqueInput, TOrderByInput> =
  {
    select: TSelect;
    where: TWhereInput;
    orderBy?: TOrderByInput;
    cursor?: TWhereUniqueInput;
    take?: number;
    skip?: number;
  };

export type UniqueQueryData<TSelect, TWhereUniqueInput> = {
  select: TSelect;
  where: TWhereUniqueInput;
};

export type QueryOptions<TOrderByInput, TWhereUniqueInput> = {
  orderBy?: TOrderByInput;
  cursor?: TWhereUniqueInput;
  take?: number;
  skip?: number;
  bypassDefaultFilters?: boolean;
};

export type BaseWhereInput<T> = {
  AND?: T | T[];
  OR?: T[];
  [key: string]: any;
};
