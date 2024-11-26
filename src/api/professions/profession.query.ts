import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

@Injectable()
export class ProfessionQuery extends BaseQuery<
  Prisma.ProfessionSelect,
  Prisma.ProfessionWhereInput,
  Prisma.ProfessionOrderByWithRelationInput
> {}
