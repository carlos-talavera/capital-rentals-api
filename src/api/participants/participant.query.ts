import { Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';


export class ParticipantQuery extends BaseQuery<
  Prisma.ParticipantSelect,
  Prisma.ParticipantWhereInput,
  Prisma.ParticipantWhereUniqueInput,
  Prisma.ParticipantOrderByWithRelationInput
> {}
