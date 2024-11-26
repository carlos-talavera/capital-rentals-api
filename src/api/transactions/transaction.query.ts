import { Injectable, Scope } from '@nestjs/common';
import { ParticipantAccessLevel, Prisma } from '@prisma/client';
import { BaseQuery } from 'src/shared/queries/base';

@Injectable({ scope: Scope.TRANSIENT })
export class TransactionQuery extends BaseQuery<
  Prisma.TransactionSelect,
  Prisma.TransactionWhereInput,
  Prisma.TransactionOrderByWithRelationInput
> {
  filterByUuid(uuid: string): this {
    this.where = {
      ...this.where,
      uuid,
    };

    return this;
  }

  filterByParticipantAccess(uuid: string): this {
    if (!this.where.participants) {
      this.where.participants = { some: {} };
    }

    this.where.participants.some = {
      ...this.where.participants.some,
      entity: {
        uuid,
      },
    };

    return this;
  }

  filterByParticipantAccessLevel(accessLevel: ParticipantAccessLevel): this {
    if (!this.where.participants) {
      this.where.participants = { some: {} };
    }

    this.where.participants.some = {
      ...this.where.participants.some,
      accessLevel,
    };

    return this;
  }
}
