export interface QueryConfig<
  TSelect,
  TWhereInput,
  TWhereUniqueInput,
  TOrderByInput,
> {
  select?: TSelect;
  where?: TWhereInput;
  whereUnique?: TWhereUniqueInput;
  orderBy?: TOrderByInput;
}
