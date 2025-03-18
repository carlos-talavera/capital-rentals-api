import { EntityQuery } from '@/api/entities/entity.query';
import type { PropertyOwnerWhereUniqueInput } from '@/api/property-owners/dto';
import type { AuthUser } from '@/shared/auth/models';
import type { PrismaTransactionClient } from '@/shared/types';
import { checkRecordExistence } from '@/shared/utils';
import { NotFoundException } from '@nestjs/common';

export class PropertyOwnerValidator {
  public async ensureIsUpdatable(
    prisma: PrismaTransactionClient,
    where: PropertyOwnerWhereUniqueInput,
    user: AuthUser,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'entity', where.uuid);

    const query = new EntityQuery(
      ['uuid'],
      {
        uuid: where.uuid,
      },
      user,
    );
    query.filterByPropertyOwnerType();

    const owner = await prisma.entity.findFirst(query.build());

    if (!owner) {
      throw new NotFoundException('Owner not found');
    }
  }
}
