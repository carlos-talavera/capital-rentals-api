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
