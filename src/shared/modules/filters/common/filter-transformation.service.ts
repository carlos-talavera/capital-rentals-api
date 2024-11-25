import { Injectable } from '@nestjs/common';

type FilterKey = keyof FilterObject;

interface FilterObject {
  eq?: any;
  contains?: any;
  startsWith?: any;
  endsWith?: any;
  gte?: any;
  lte?: any;
  lt?: any;
  gt?: any;
  not?: any;
}

@Injectable()
export class FilterTransformationService {
  transformWhere(where: any): any {
    if (!where) return undefined;

    const prismaWhere: Record<string, any> = {};

    for (const key in where) {
      const value = where[key];

      if (value instanceof Object && value !== null && !Array.isArray(value)) {
        if (this.isFilterObject(value)) {
          prismaWhere[key] = this.buildFilter(value);
        } else {
          prismaWhere[key] = this.transformWhere(value);
        }
      } else if (Array.isArray(value)) {
        prismaWhere[key] = value.map(this.transformWhere.bind(this));
      } else {
        prismaWhere[key] = value;
      }
    }

    return prismaWhere;
  }

  private buildFilter(filter: FilterObject): any {
    const prismaFilter: any = {};

    // * Check for undefined to accept null values where needed
    if (filter.eq !== undefined) prismaFilter.equals = filter.eq;
    if (filter.contains) {
      prismaFilter.contains = filter.contains;
      prismaFilter.mode = 'insensitive';
    }
    if (filter.startsWith) {
      prismaFilter.startsWith = filter.startsWith;
      prismaFilter.mode = 'insensitive';
    }
    if (filter.endsWith) {
      prismaFilter.endsWith = filter.endsWith;
      prismaFilter.mode = 'insensitive';
    }
    if (filter.gte) prismaFilter.gte = filter.gte;
    if (filter.lte) prismaFilter.lte = filter.lte;
    if (filter.lt) prismaFilter.lt = filter.lt;
    if (filter.gt) prismaFilter.gt = filter.gt;
    if (filter.not !== undefined) prismaFilter.not = filter.not;

    return prismaFilter;
  }

  private isFilterObject(obj: Record<string, any>): boolean {
    const filterKeys: FilterKey[] = [
      'eq',
      'contains',
      'startsWith',
      'endsWith',
      'gte',
      'lte',
      'lt',
      'gt',
      'not',
    ];
    return Object.keys(obj).some((key) =>
      filterKeys.includes(key as FilterKey),
    );
  }
}
