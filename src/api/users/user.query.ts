import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

@Injectable()
export class UserQuery extends BaseQuery<
  Prisma.UserSelect,
  Prisma.UserWhereInput,
  Prisma.UserOrderByWithRelationInput
> {}
