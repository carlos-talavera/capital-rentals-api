import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

@Injectable()
export class StateQuery extends BaseQuery<
  Prisma.StateSelect,
  Prisma.StateWhereInput,
  Prisma.StateOrderByWithRelationInput
> {}
