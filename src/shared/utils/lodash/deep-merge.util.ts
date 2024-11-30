import { isArray, isEqual, mergeWith, uniqWith } from 'lodash';

export function mergeWithDeepChecking<T>(target: T, source: T): T {
  return mergeWith(target, source, (objValue, srcValue) => {
    if (isArray(objValue)) {
      return uniqWith([...objValue, ...srcValue], isEqual);
    }
    if (typeof objValue === 'object' && typeof srcValue === 'object') {
      return mergeWithDeepChecking(objValue, srcValue);
    }
    return undefined;
  });
}
