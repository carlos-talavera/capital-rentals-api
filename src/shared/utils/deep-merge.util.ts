import { isArray, isEqual, mergeWith, uniqWith } from 'lodash';

export function deepMerge<T>(target: T, source: T): T {
  return mergeWith(target, source, (objValue, srcValue) => {
    if (isArray(objValue)) {
      return uniqWith([...objValue, ...srcValue], isEqual);
    }
    if (typeof objValue === 'object' && typeof srcValue === 'object') {
      return deepMerge(objValue, srcValue);
    }
    return undefined;
  });
}
