import type {
  PropertyCaptureInput,
  PropertyListInput,
  PropertyUpdateInput,
  PropertyWhereUniqueInput,
} from '@/api/properties/dto';
import { PropertyQuery } from '@/api/properties/property.query';
import { PropertyAccessValidator } from '@/api/property-accesses/property-access.validator';
import { PropertyOwnerValidator } from '@/api/property-owners/property-owner.validator';
import { TransactionQuery } from '@/api/transactions/transaction.query';
import type { AuthUser } from '@/shared/auth/models';
import { Errors } from '@/shared/constants';
import type { PrismaTransactionClient } from '@/shared/types';
import {
  checkRecordExistence,
  validatePropertyDetailsUpdate,
} from '@/shared/utils';
import { ForbiddenException, Injectable } from '@nestjs/common';
import { GraphQLError } from 'graphql';

@Injectable()
export class PropertyValidator {
  constructor(
    private readonly propertyOwnerValidator: PropertyOwnerValidator,
    private readonly propertyAccessValidator: PropertyAccessValidator,
  ) {}

  public async ensureIsListable(
    prisma: PrismaTransactionClient,
    data: PropertyListInput,
    user: AuthUser,
  ): Promise<void> {
    await checkRecordExistence(
      prisma,
      'city',
      data.details.address.city.connect.uuid,
    );

    const query = new PropertyQuery(['uuid'], { phone: data.phone }, user);

    const existingProperty = await prisma.property.findFirst(query.build());

    if (existingProperty) {
      throw new GraphQLError(Errors.PHONE_ALREADY_EXISTS.message, {
        extensions: {
          code: Errors.PHONE_ALREADY_EXISTS.code,
        },
      });
    }
  }

  public async ensureIsCapturable(
    prisma: PrismaTransactionClient,
    data: PropertyCaptureInput,
    user: AuthUser,
  ): Promise<void> {
    await checkRecordExistence(
      prisma,
      'city',
      data.details.address.city.connect.uuid,
    );

    await this.propertyOwnerValidator.ensureIsUpdatable(
      prisma,
      data.owner.connect,
      user,
    );
  }

  public async ensureIsPublishable(
    prisma: PrismaTransactionClient,
    where: PropertyWhereUniqueInput,
    user: AuthUser,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'property', where.uuid);

    const query = new TransactionQuery(
      ['uuid'],
      { property: { uuid: where.uuid } },
      user,
    );

    query.filterByDraft();

    const transaction = await prisma.transaction.findFirst(query.build());

    if (!transaction) {
      throw new ForbiddenException(
        'Cannot publish a property that is not in draft',
      );
    }
  }

  public async ensureIsUpdatable(
    prisma: PrismaTransactionClient,
    where: PropertyWhereUniqueInput,
    user: AuthUser,
    data?: PropertyUpdateInput,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'property', where.uuid);

    await this.propertyAccessValidator.authorizePropertyAccess(
      prisma,
      where,
      user,
    );

    if (!data) return;

    const query = new PropertyQuery(
      ['uses'],
      {
        uuid: where.uuid,
      },
      user,
    );

    const property = await prisma.property.findFirst(query.build());

    validatePropertyDetailsUpdate(data.details, property.uses);
  }
}
