import type {
  PropertyCaptureInput,
  PropertyListInput,
  PropertyUpdateInput,
  PropertyWhereUniqueInput,
} from '@/api/properties/dto';
import { PropertyQuery } from '@/api/properties/property.query';
import { PropertyAccessValidator } from '@/api/property-accesses/property-access.validator';
import { PropertyOwnerValidator } from '@/api/property-owners/property-owner.validator';
import type { AuthUser } from '@/shared/auth/models';
import { Errors } from '@/shared/constants';
import type { PrismaTransactionClient } from '@/shared/types';
import {
  checkRecordExistence,
  validatePropertyDetailsUpdate,
} from '@/shared/utils';
import { Injectable } from '@nestjs/common';
import { GraphQLError } from 'graphql';

@Injectable()
export class PropertyValidator {
  constructor(
    private readonly propertyOwnerValidator: PropertyOwnerValidator,
    private readonly propertyAccessValidator: PropertyAccessValidator,
  ) {}

  // TODO: check if the phone number is unique, if not, throw a custom error to be shown in the frontend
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

    // TODO: remove this when role guards are implemented
    // if (owner.type === EntityType.LEAD) {
    //   throw new ForbiddenException('Leads cannot have properties.');
    // }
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
