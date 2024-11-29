import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';


export class StateQuery extends BaseQuery<
  Prisma.StateSelect,
  Prisma.StateWhereInput,
  Prisma.StateWhereUniqueInput,
  Prisma.StateOrderByWithRelationInput
> {}
