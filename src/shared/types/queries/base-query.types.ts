export interface QueryOperations<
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
};

export type BaseWhereInput<T> = {
  AND?: T | T[];
  OR?: T[];
};
