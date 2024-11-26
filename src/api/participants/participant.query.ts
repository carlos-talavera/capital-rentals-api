import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

@Injectable()
export class ParticipantQuery extends BaseQuery<
  Prisma.ParticipantSelect,
  Prisma.ParticipantWhereInput,
  Prisma.ParticipantOrderByWithRelationInput
> {}
