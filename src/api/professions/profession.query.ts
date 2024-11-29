import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';


export class ProfessionQuery extends BaseQuery<
  Prisma.ProfessionSelect,
  Prisma.ProfessionWhereInput,
  Prisma.ProfessionWhereUniqueInput,
  Prisma.ProfessionOrderByWithRelationInput
> {}
