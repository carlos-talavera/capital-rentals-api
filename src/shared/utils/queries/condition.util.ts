export function updateNestedConditions<
  TWhereInput,
  K1 extends keyof TWhereInput,
  K2 extends keyof TWhereInput[K1],
  V extends TWhereInput[K1][K2],
>(target: TWhereInput, key1: K1, key2: K2, value: V): void {
  if (!target[key1] || typeof target[key1] !== 'object') {
    target[key1] = {} as TWhereInput[K1];
  }

  if (!target[key1][key2] || typeof target[key1][key2] !== 'object') {
    target[key1][key2] = {} as TWhereInput[K1][K2];
  }

  target[key1][key2] = {
    ...target[key1][key2],
    ...value,
  };
}
