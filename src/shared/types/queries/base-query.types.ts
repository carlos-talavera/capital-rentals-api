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

// export type IsUnion<T> = [T] extends [infer U]
//   ? U extends any
//     ? [T] extends [U]
//       ? false
//       : true
//     : false
//   : never;

// export type Paths<T, D extends number = 10> = [D] extends [never]
//   ? never
//   : T extends object
//     ? {
//         [K in keyof T]-?: K extends string
//           ? T[K] extends boolean
//             ? `${K}` // If it's a boolean, treat it as a leaf node
//             : IsUnion<T[K]> extends true
//               ?
//                   | `${K}`
//                   | (Paths<Extract<T[K], object>, Prev[D]> extends infer R
//                       ? `${K}.${R & string}`
//                       : never)
//               :
//                   | `${K}`
//                   | (Paths<T[K], Prev[D]> extends infer R
//                       ? `${K}.${R & string}`
//                       : never)
//           : never;
//       }[keyof T]
//     : never;

// export type Prev = [never, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// export type ModelSelect = Paths<Property, 3> | Paths<Entity, 3>;
