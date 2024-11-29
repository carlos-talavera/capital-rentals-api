import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';


export class UserQuery extends BaseQuery<
  Prisma.UserSelect,
  Prisma.UserWhereInput,
  Prisma.UserWhereUniqueInput,
  Prisma.UserOrderByWithRelationInput
> {}
