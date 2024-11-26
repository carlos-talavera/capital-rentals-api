import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

@Injectable()
export class CountryQuery extends BaseQuery<
  Prisma.CountrySelect,
  Prisma.CountryWhereInput,
  Prisma.CountryOrderByWithRelationInput
> {}
