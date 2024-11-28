import { Injectable, Scope } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

@Injectable({ scope: Scope.TRANSIENT })
export class CityQuery extends BaseQuery<
  Prisma.CitySelect,
  Prisma.CityWhereInput,
  Prisma.CityWhereUniqueInput,
  Prisma.CityOrderByWithRelationInput
> {}
