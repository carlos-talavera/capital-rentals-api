import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

export class CityQuery extends BaseQuery<
  Prisma.CitySelect,
  Prisma.CityWhereInput,
  Prisma.CityWhereUniqueInput,
  Prisma.CityOrderByWithRelationInput
> {}
