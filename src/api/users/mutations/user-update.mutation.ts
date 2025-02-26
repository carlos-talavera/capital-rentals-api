import { EntityUpdateMutation } from '@/api/entities/mutations';
import type { UserUpdateInput } from '@/api/users/dto';
import type { UserSelect } from '@/api/users/models';
import { BaseMutation } from '@/shared/mutations/base';
import type { PrismaTransactionClient } from '@/shared/types';
import type { Prisma } from '@prisma/client';
import { isEmpty } from 'lodash';

export class UserUpdateMutation extends BaseMutation<
  Prisma.UserUpdateInput,
  UserSelect['select']
> {
  constructor(
    prisma: PrismaTransactionClient,
    data: Omit<UserUpdateInput, 'entity'>,
    select?: UserSelect['select'],
  ) {
    super(prisma, data, select);
  }

  public setEntity(entity: Omit<UserUpdateInput['entity'], 'avatar'>): this {
    if (isEmpty(entity)) {
      return this;
    }

    const entityMutation = new EntityUpdateMutation(this.prisma, entity);

    entityMutation.setAddress(entity.address);

    return this.merge({
      entity: {
        update: entityMutation.build().data,
      },
    });
  }

  public setEntityAvatar(avatar: string): this {
    const entityMutation = new EntityUpdateMutation(this.prisma, {});

    entityMutation.setAvatar(avatar);

    return this.merge({
      entity: {
        update: entityMutation.build().data,
      },
    });
  }
}
