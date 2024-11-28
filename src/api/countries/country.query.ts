import { Injectable, Scope } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

@Injectable({ scope: Scope.TRANSIENT })
export class CountryQuery extends BaseQuery<
  Prisma.CountrySelect,
  Prisma.CountryWhereInput,
  Prisma.CountryWhereUniqueInput,
  Prisma.CountryOrderByWithRelationInput
> {}
