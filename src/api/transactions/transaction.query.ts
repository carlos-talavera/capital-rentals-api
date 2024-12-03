import { ParticipantAccessLevel, Prisma } from '@prisma/client';
import { AuthUser } from 'src/shared/auth/models';
import { BaseQuery } from 'src/shared/queries/base';
import { QueryOptions } from 'src/shared/types';

export class TransactionQuery extends BaseQuery<
  Prisma.TransactionSelect,
  Prisma.TransactionWhereInput,
  Prisma.TransactionWhereUniqueInput,
  Prisma.TransactionOrderByWithRelationInput
> {
  constructor(
    select: Prisma.TransactionSelect | (keyof Prisma.TransactionSelect)[],
    where: Prisma.TransactionWhereInput,
    user: AuthUser,
    options?: QueryOptions<
      Prisma.TransactionOrderByWithRelationInput,
      Prisma.TransactionWhereUniqueInput
    >,
  ) {
    super(select, where, user, options);

    this.filterByNonDeleted();

    if (this.select.participants) {
      this.filterByNonDeletedParticipants();
    }
  }

  filterByParticipantAccess(uuid: string): this {
    this.addNestedCondition('participants', 'every', { entity: { uuid } });

    return this;
  }

  filterByParticipantAccessLevel(accessLevel: ParticipantAccessLevel): this {
    this.addNestedCondition('participants', 'some', { accessLevel });

    return this;
  }

  private filterByNonDeletedParticipants(): this {
    this.addNestedCondition('participants', 'every', { deletedAt: null });

    return this;
  }
}
