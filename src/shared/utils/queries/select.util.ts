export function mergeSelects(target: any, source: any): any {
  for (const key of Object.keys(source)) {
    if (
      key in target &&
      typeof target[key] === 'object' &&
      typeof source[key] === 'object'
    ) {
      target[key].select = this.mergeSelects(
        target[key].select || {},
        source[key].select,
      );
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

export function convertFieldsToSelect<T>(fields: (keyof T)[]): T {
  return fields.reduce((acc, key) => {
    (acc as Record<string, boolean>)[key as string] = true;
    return acc;
  }, {} as T);
}
