import { ParticipantAccessLevel, Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';


export class TransactionQuery extends BaseQuery<
  Prisma.TransactionSelect,
  Prisma.TransactionWhereInput,
  Prisma.TransactionWhereUniqueInput,
  Prisma.TransactionOrderByWithRelationInput
> {
  filterByParticipantAccess(uuid: string): this {
    this.addNestedCondition('participants', 'every', { entity: { uuid } });

    return this;
  }

  filterByParticipantAccessLevel(accessLevel: ParticipantAccessLevel): this {
    this.addNestedCondition('participants', 'some', { accessLevel });

    return this;
  }
}
