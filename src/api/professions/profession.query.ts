import { Injectable, Scope } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

@Injectable({ scope: Scope.TRANSIENT })
export class ProfessionQuery extends BaseQuery<
  Prisma.ProfessionSelect,
  Prisma.ProfessionWhereInput,
  Prisma.ProfessionWhereUniqueInput,
  Prisma.ProfessionOrderByWithRelationInput
> {}
