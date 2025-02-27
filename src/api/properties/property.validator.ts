import type {
  PropertyCreateInput,
  PropertyCreateWithoutOwnerInput,
  PropertyUpdateInput,
  PropertyWhereUniqueInput,
} from '@/api/properties/dto';
import { PropertyQuery } from '@/api/properties/property.query';
import { PropertyAccessValidator } from '@/api/property-accesses/property-access.validator';
import { PropertyOwnerValidator } from '@/api/property-owners/property-owner.validator';
import type { AuthUser } from '@/shared/auth/models';
import type { PrismaTransactionClient } from '@/shared/types';
import {
  checkRecordExistence,
  validatePropertyDetailsUpdate,
} from '@/shared/utils';
import { Injectable } from '@nestjs/common';
import { omit } from 'lodash';

@Injectable()
export class PropertyValidator {
  constructor(
    private readonly propertyOwnerValidator: PropertyOwnerValidator,
    private readonly propertyAccessValidator: PropertyAccessValidator,
  ) {}

  public async ensureIsCreatableWithoutOwner(
    prisma: PrismaTransactionClient,
    data: Omit<PropertyCreateWithoutOwnerInput, 'phone'>,
  ): Promise<void> {
    await checkRecordExistence(
      prisma,
      'city',
      data.details.address.city.connect.uuid,
    );
  }

  public async ensureIsCreatable(
    prisma: PrismaTransactionClient,
    data: PropertyCreateInput,
    user: AuthUser,
  ): Promise<void> {
    this.ensureIsCreatableWithoutOwner(prisma, omit(data, 'owner'));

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
