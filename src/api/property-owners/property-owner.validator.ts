import { EntityQuery } from '@/api/entities/entity.query';
import type {
  PropertyOwnerCreateInput,
  PropertyOwnerWhereUniqueInput,
} from '@/api/property-owners/dto';
import type { AuthUser } from '@/shared/auth/models';
import { Errors } from '@/shared/constants';
import type { PrismaTransactionClient } from '@/shared/types';
import { checkRecordExistence } from '@/shared/utils';
import { NotFoundException } from '@nestjs/common';
import { GraphQLError } from 'graphql';

export class PropertyOwnerValidator {
  public async ensureIsCreatable(
    prisma: PrismaTransactionClient,
    data: PropertyOwnerCreateInput,
    user: AuthUser,
  ): Promise<void> {
    const query = new EntityQuery(['uuid'], {}, user, {
      bypassDefaultFilters: true,
    });

    query.filterByUnique(data);

    const entity = await prisma.entity.findFirst(query.build());

    if (entity) {
      throw new GraphQLError(Errors.EMAIL_PHONE_ALREADY_EXISTS.message, {
        extensions: {
          code: Errors.EMAIL_PHONE_ALREADY_EXISTS.code,
        },
      });
    }
  }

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
