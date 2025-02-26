import { EntityQuery } from '@/api/entities/entity.query';
import type { EntitySelect } from '@/api/entities/models';
import type { AuthUser } from '@/shared/auth/models';
import { BaseMutation } from '@/shared/mutations/base';
import type { PrismaTransactionClient } from '@/shared/types';
import { type Prisma } from '@prisma/client';
import { isEmpty } from 'lodash';

export class EntityDeleteMutation extends BaseMutation<
  Prisma.EntityUpdateInput,
  EntitySelect['select']
> {
  constructor(
    prisma: PrismaTransactionClient,
    data: { deletedAt: Date },
    select?: EntitySelect['select'],
    user?: AuthUser,
  ) {
    super(prisma, data, select, user);
  }

  public setInterests(): this {
    return this.merge({
      interests: {
        updateMany: {
          where: {},
          data: {
            deletedAt: this.data.deletedAt,
          },
        },
      },
    });
  }

  public setConnections(): this {
    return this.merge({
      connections: {
        updateMany: {
          where: {},
          data: {
            deletedAt: this.data.deletedAt,
          },
        },
      },
    });
  }

  public async setAddressIfExists(): Promise<this> {
    const query = new EntityQuery([], {}, this.user);

    query.selectAddress(['uuid']);

    const entity = await this.prisma.entity.findFirst(query.build());

    if (isEmpty(entity?.address)) {
      return this;
    }

    return this.merge({
      address: {
        update: {
          data: {
            deletedAt: this.data.deletedAt,
          },
        },
      },
    });
  }
}
