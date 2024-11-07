import { Injectable } from '@nestjs/common';

@Injectable()
export class FilterService {
  transformWhere(where?: any): any {
    if (!where) return undefined;

    const prismaWhere: any = {};

    for (const key in where) {
      if (where[key] instanceof Object && !Array.isArray(where[key])) {
        prismaWhere[key] = this.buildFilter(where[key]);
      } else if (Array.isArray(where[key])) {
        prismaWhere[key] = where[key].map(this.transformWhere.bind(this));
      } else {
        prismaWhere[key] = where[key];
      }
    }

    return prismaWhere;
  }

  private buildFilter(filter: any): any {
    const prismaFilter: any = {};

    if (filter.eq) prismaFilter.equals = filter.eq;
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
    if (filter.not) prismaFilter.not = filter.not;

    return prismaFilter;
  }
}
