export function convertFieldsToSelect<T>(fields: (keyof T)[]): T {
  return fields.reduce((acc, key) => {
    (acc as Record<string, boolean>)[key as string] = true;
    return acc;
  }, {} as T);
}

export function convertSelectToFields<T>(select: T): (keyof T)[] {
  return Object.keys(select) as (keyof T)[];
}
