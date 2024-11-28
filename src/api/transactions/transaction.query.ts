import { Injectable, Scope } from '@nestjs/common';
import { ParticipantAccessLevel, Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

@Injectable({ scope: Scope.TRANSIENT })
export class TransactionQuery extends BaseQuery<
  Prisma.TransactionSelect,
  Prisma.TransactionWhereInput,
  Prisma.TransactionWhereUniqueInput,
  Prisma.TransactionOrderByWithRelationInput
> {
  selectUuid(): this {
    this.select = {
      ...this.select,
      uuid: true,
    };

    return this;
  }

  filterByUuid(uuid: string): this {
    this.whereUnique = {
      uuid,
    };

    this.addCondition({ uuid });

    return this;
  }

  filterByParticipantAccess(uuid: string): this {
    this.addNestedCondition('participants', 'every', { entity: { uuid } });

    return this;
  }

  filterByParticipantAccessLevel(accessLevel: ParticipantAccessLevel): this {
    this.addNestedCondition('participants', 'some', { accessLevel });

    return this;
  }
}
