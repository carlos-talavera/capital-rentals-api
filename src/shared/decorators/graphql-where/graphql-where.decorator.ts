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
      prismaFilter[key] = filter[key];
    }
  }

  return prismaFilter;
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
