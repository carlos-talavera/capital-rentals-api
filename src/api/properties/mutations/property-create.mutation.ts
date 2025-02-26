import type { PropertyCreateInput } from '@/api/properties/dto';
import type { PropertySelect } from '@/api/properties/models';
import type { AuthUser } from '@/shared/auth/models';
import { BaseMutation } from '@/shared/mutations/base';
import type { PrismaTransactionClient } from '@/shared/types';
import { getCreatorUuid } from '@/shared/utils';
import type { Prisma } from '@prisma/client';
import { InviteStatus } from '@prisma/client';
import { isEmpty } from 'lodash';

export class PropertyCreateMutation extends BaseMutation<
  Prisma.PropertyCreateInput,
  PropertySelect['select']
> {
  constructor(
    prisma: PrismaTransactionClient,
    data: Omit<PropertyCreateInput, 'media' | 'details'>,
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

  public setDetails(
    details: Omit<PropertyCreateInput['details'], 'address'>,
  ): this {
    if (isEmpty(details)) {
      return this;
    }

    return this.merge({
      details: {
        create: details,
      },
    });
  }

  public setAddress(
    address: NonNullable<PropertyCreateInput['details']>['address'],
  ): this {
    if (isEmpty(address)) {
      return this;
    }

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
