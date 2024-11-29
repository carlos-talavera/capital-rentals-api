import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';


export class CountryQuery extends BaseQuery<
  Prisma.CountrySelect,
  Prisma.CountryWhereInput,
  Prisma.CountryWhereUniqueInput,
  Prisma.CountryOrderByWithRelationInput
> {}
