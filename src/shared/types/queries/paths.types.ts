/* eslint-disable @typescript-eslint/no-unsafe-function-type */
import { Entity } from 'src/api/entities/models';
import { EntityConnection } from 'src/api/entity-connections/models';
import { Property } from 'src/api/properties/models';
import { PathTypeMap } from './path-type-map.type';

type IsDate<T> = T extends Date ? true : false;

type NonFunctionKeys<T> = {
  [K in keyof T]: T[K] extends Function ? never : K;
}[keyof T];

type Paths<T, D extends number = 10> = [D] extends [never]
  ? never
  : T extends object
    ? IsDate<T> extends true
      ? never
      : {
          [K in keyof T]-?: K extends string
            ? T[K] extends boolean
              ? `${K}`
              : IsUnion<T[K]> extends true
                ?
                    | `${K}`
                    | (Paths<Extract<T[K], object>, Prev[D]> extends infer R
                        ? `${K}.${R & string}`
                        : never)
                : T[K] extends Array<infer U>
                  ?
                      | `${K}`
                      | (Paths<U, Prev[D]> extends infer R
                          ? `${K}.${R & string}`
                          : never)
                  :
                      | `${K}`
                      | (Paths<T[K], Prev[D]> extends infer R
                          ? `${K}.${R & string}`
                          : never)
            : never;
        }[NonFunctionKeys<T>]
    : never;

type IsUnion<T> = [T] extends [infer U]
  ? U extends any
    ? [T] extends [U]
      ? false
      : true
    : false
  : never;

type Prev = [never, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export type PathToType<
  T,
  Path extends string,
> = Path extends `${infer Key}.${infer Rest}`
  ? Key extends keyof T
    ? PathToType<T[Key], Rest>
    : never
  : Path extends keyof T
    ? T[Path]
    : never;

export type FieldKeys<T> = keyof T extends string ? keyof T : never;

export type PathToResolvedType<P extends ModelSelect> =
  P extends keyof PathTypeMap ? PathTypeMap[P] : never;

export type ModelSelect =
  | Paths<Property, 2>
  | Paths<Entity, 2>
  | Paths<EntityConnection, 2>;
