import { Injectable, Scope } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

@Injectable({ scope: Scope.TRANSIENT })
export class LeadInterestQuery extends BaseQuery<
  Prisma.EntityInterestSelect,
  Prisma.EntityInterestWhereInput,
  Prisma.EntityInterestOrderByWithRelationInput
> {}
