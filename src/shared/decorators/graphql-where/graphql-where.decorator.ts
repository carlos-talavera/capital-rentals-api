import type { ExecutionContext } from '@nestjs/common';
import { createParamDecorator } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';
import { endOfDay, startOfDay } from 'date-fns';
import { fromZonedTime, toZonedTime } from 'date-fns-tz';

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

export function transformDateField(
  value: any,
  key: string,
  userTimezone: string = 'America/Costa_Rica',
): any {
  if (value instanceof Date) {
    const isMidnightUtc =
      value.getUTCHours() === 0 &&
      value.getUTCMinutes() === 0 &&
      value.getUTCSeconds() === 0 &&
      value.getUTCMilliseconds() === 0;

    if (isMidnightUtc) {
      const datePart = value.toISOString().slice(0, 10);
      return processDatePart(datePart, key, userTimezone);
    }
    return value;
  }

  if (typeof value === 'string' && !isNaN(Date.parse(value))) {
    if (value.endsWith('T00:00:00.000Z')) {
      const datePart = value.slice(0, 10);
      return processDatePart(datePart, key, userTimezone);
    }
    return new Date(value);
  }

  return value;
}

function processDatePart(
  datePart: string,
  key: string,
  userTimezone: string,
): Date {
  const localDate = toZonedTime(datePart, userTimezone);

  let adjustedLocal: Date;
  if (key === 'gte' || key === 'gt') {
    adjustedLocal = startOfDay(localDate);
  } else if (key === 'lte' || key === 'lt') {
    adjustedLocal = endOfDay(localDate);
  } else {
    adjustedLocal = localDate;
  }

  return fromZonedTime(adjustedLocal, userTimezone);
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
