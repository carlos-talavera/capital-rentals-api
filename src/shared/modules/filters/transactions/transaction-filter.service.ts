import { Injectable } from '@nestjs/common';
import { ParticipantAccessLevel, Prisma } from '@prisma/client';
import { BaseFilterService } from '../base';

@Injectable()
export class TransactionFilterService extends BaseFilterService<Prisma.TransactionWhereInput> {
  addParticipantAccessFilter(uuid: string): this {
    if (!this.filter.participants) {
      this.filter.participants = { some: {} };
    }

    this.filter.participants.some = {
      ...this.filter.participants.some,
      entity: {
        uuid,
      },
    };

    return this;
  }

  addParticipantAccessLevelFilter(accessLevel: ParticipantAccessLevel): this {
    if (!this.filter.participants) {
      this.filter.participants = { some: {} };
    }

    this.filter.participants.some = {
      ...this.filter.participants.some,
      accessLevel,
    };

    return this;
  }
}
