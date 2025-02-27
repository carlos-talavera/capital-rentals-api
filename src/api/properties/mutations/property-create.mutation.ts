import type { PropertyCreateInput } from '@/api/properties/dto';
import type { PropertySelect } from '@/api/properties/models';
import type { PropertyOwnerCreateOneWithoutPropertiesInput } from '@/api/property-owners/dto';
import type { AuthUser } from '@/shared/auth/models';
import { BaseMutation } from '@/shared/mutations/base';
import type { PrismaTransactionClient } from '@/shared/types';
import { getCreatorUuid } from '@/shared/utils';
import type { Prisma } from '@prisma/client';
import { InviteStatus } from '@prisma/client';

export class PropertyCreateMutation extends BaseMutation<
  Prisma.PropertyCreateInput,
  PropertySelect['select']
> {
  constructor(
    prisma: PrismaTransactionClient,
    data: Omit<PropertyCreateInput, 'media' | 'details' | 'owner'>,
    select?: PropertySelect['select'],
    user?: AuthUser,
  ) {
    super(prisma, data, select, user);
  }

  public setAccess(): this {
    return this.merge({
      accesses: {
        create: {
          status: InviteStatus.ACCEPTED,
          agent: {
            connect: {
              uuid: getCreatorUuid(this.user),
            },
          },
        },
      },
    });
  }

  public setOwner(owner: PropertyOwnerCreateOneWithoutPropertiesInput): this {
    return this.merge({
      owner,
    });
  }

  public setDetails(
    details: Omit<PropertyCreateInput['details'], 'address'>,
  ): this {
    return this.merge({
      details: {
        create: details,
      },
    });
  }

  public setAddress(address: PropertyCreateInput['details']['address']): this {
    return this.merge({
      details: {
        create: {
          address: {
            create: address,
          },
        },
      },
    });
  }
}
