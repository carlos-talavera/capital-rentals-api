import { Injectable, Scope } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

@Injectable({ scope: Scope.TRANSIENT })
export class StateQuery extends BaseQuery<
  Prisma.StateSelect,
  Prisma.StateWhereInput,
  Prisma.StateWhereUniqueInput,
  Prisma.StateOrderByWithRelationInput
> {}
