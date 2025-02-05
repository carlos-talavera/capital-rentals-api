import type { ExecutionContext } from '@nestjs/common';
import { createParamDecorator } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';

export const QUERY_FILTERS = [
  'equals',
  'in',
  'contains',
  'startsWith',
  'endsWith',
  'gt',
  'gte',
  'lt',
  'lte',
  'not',
  'notIn',
];

function transformWhere(where: any): any {
  if (!where) return undefined;

  const prismaWhere: Record<string, any> = {};

  for (const key in where) {
    const value = where[key];

    if (isFilterObject(value)) {
      prismaWhere[key] = transformFilter(value);
    } else if (isPlainObject(value)) {
      prismaWhere[key] = transformWhere(value);
    } else if (Array.isArray(value)) {
      prismaWhere[key] = value.map(transformWhere);
    } else {
      prismaWhere[key] = value;
    }
  }

  return prismaWhere;
}

function isPlainObject(value: any): boolean {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isFilterObject(value: any): boolean {
  return isPlainObject(value) && QUERY_FILTERS.includes(Object.keys(value)[0]);
}

function transformFilter(filter: Record<string, any>): any {
  const prismaFilter: Record<string, any> = {};

  for (const key in filter) {
    if (['contains', 'startsWith', 'endsWith'].includes(key)) {
      prismaFilter[key] = filter[key];
      prismaFilter.mode = 'insensitive';
    } else {
      prismaFilter[key] = transformDateField(filter[key], key);
    }
  }

  return prismaFilter;
}

function transformDateField(value: any, key: string): any {
  if (typeof value === 'string' || value instanceof Date) {
    const parsedDate =
      value instanceof Date ? value.getTime() : Date.parse(value);

    if (!isNaN(parsedDate)) {
      const date = new Date(parsedDate);

      if (key === 'gte' || key === 'gt') {
        date.setUTCHours(0, 0, 0, 0);
      } else if (key === 'lte' || key === 'lt') {
        date.setUTCHours(23, 59, 59, 999);
      }

      return date;
    }
  }

  return value;
}

export const GraphQLWhere: () => ParameterDecorator = createParamDecorator(
  (_: unknown, context: ExecutionContext) => {
    const ctx = GqlExecutionContext.create(context);
    const args = ctx.getArgs();

    const transformedWhere = transformWhere(args.where);

    args.where = transformedWhere;

    return args;
  },
);
