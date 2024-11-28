import { Injectable, Scope } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

@Injectable({ scope: Scope.TRANSIENT })
export class ParticipantQuery extends BaseQuery<
  Prisma.ParticipantSelect,
  Prisma.ParticipantWhereInput,
  Prisma.ParticipantWhereUniqueInput,
  Prisma.ParticipantOrderByWithRelationInput
> {}
