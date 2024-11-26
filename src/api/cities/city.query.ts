import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

@Injectable()
export class CityQuery extends BaseQuery<
  Prisma.CitySelect,
  Prisma.CityWhereInput,
  Prisma.CityOrderByWithRelationInput
> {}
