import type { ExecutionContext } from '@nestjs/common';
import { createParamDecorator } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';

function transformWhere(where: any): any {
  if (!where) return undefined;

  const prismaWhere: Record<string, any> = {};

  for (const key in where) {
    const value = where[key];

    if (isPlainObject(value)) {
      prismaWhere[key] = transformFilter(value);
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

function transformDateField(value: any, operator: string): any {
  const parsedDate = Date.parse(value);

  if (!isNaN(parsedDate)) {
    const date = new Date(parsedDate);

    if (operator === 'gte' || operator === 'gt') {
      date.setUTCHours(0, 0, 0, 0);
    } else if (operator === 'lte' || operator === 'lt') {
      date.setUTCHours(23, 59, 59, 999);
    }

    return date;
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
