import isArray from 'lodash/isArray';
import isEqual from 'lodash/isEqual';
import mergeWith from 'lodash/mergeWith';
import uniqWith from 'lodash/uniqWith';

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
