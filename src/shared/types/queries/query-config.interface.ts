export interface QueryConfig<TSelect, TWhereInput, TOrderByInput> {
  select?: TSelect;
  where?: TWhereInput;
  orderBy?: TOrderByInput;
}
