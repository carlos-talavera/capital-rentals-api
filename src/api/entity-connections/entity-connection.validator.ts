import { EntityQuery } from '@/api/entities/entity.query';
import {
  EntityConnectionCreateForEmploymentInput,
  EntityConnectionCreateForPartnershipInput,
} from '@/api/entity-connections/dto';
import { AuthUser } from '@/shared/auth/models';
import { PrismaTransactionClient } from '@/shared/types';
import { checkRecordExistence } from '@/shared/utils';
import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { EntityType } from '@prisma/client';

@Injectable()
export class EntityConnectionValidator {
  public async ensureEmploymentIsCreatable(
    data: EntityConnectionCreateForEmploymentInput,
  ): Promise<void> {
    if (data.entity.connect) {
      throw new ForbiddenException('Cannot connect to an agent');
    }
  }

  public async ensurePartnershipIsCreatable(
    prisma: PrismaTransactionClient,
    data: EntityConnectionCreateForPartnershipInput,
    user: AuthUser,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'entity', data.entity.connect.uuid);

    const query = new EntityQuery(
      ['type'],
      { uuid: data.entity.connect.uuid, deletedAt: null },
      user,
      { bypassDefaultFilters: true },
    );

    const entity = await prisma.entity.findFirst(query.build());

    if (entity.type !== EntityType.AGENT) {
      throw new NotFoundException('Agent not found');
    }
  }
}
