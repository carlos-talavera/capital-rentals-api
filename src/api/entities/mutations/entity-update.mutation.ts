import type { EntityUpdateInput } from '@/api/entities/dto';
import { EntityQuery } from '@/api/entities/entity.query';
import type { EntitySelect } from '@/api/entities/models';
import type { ProfessionUpdateOneWithoutEntitiesInput } from '@/api/professions/dto';
import type { AuthUser } from '@/shared/auth/models';
import { BaseMutation } from '@/shared/mutations/base';
import type { PrismaTransactionClient } from '@/shared/types';
import { type Prisma } from '@prisma/client';
import { isEmpty } from 'lodash';

export class EntityUpdateMutation extends BaseMutation<
  Prisma.EntityUpdateInput,
  EntitySelect['select']
> {
  constructor(
    prisma: PrismaTransactionClient,
    data: Omit<EntityUpdateInput, 'avatar' | 'address'>,
    select?: EntitySelect['select'],
    user?: AuthUser,
  ) {
    const activeDataSelect =
      !isEmpty(select) && !isEmpty(user)
        ? new EntityQuery(select, {}, user).build().select
        : undefined;
    super(prisma, data, activeDataSelect, user);
  }

  public setAvatar(avatar: string): this {
    if (isEmpty(avatar)) {
      return this;
    }

    return this.merge({
      avatar,
    });
  }

  public setAddress(address: EntityUpdateInput['address']): this {
    if (isEmpty(address)) {
      return this;
    }

    return this.merge({
      address: {
        upsert: {
          update: address,
          create: address,
        },
      },
    });
  }

  public setProfession(
    profession: ProfessionUpdateOneWithoutEntitiesInput,
  ): this {
    if (isEmpty(profession)) {
      return this;
    }

    return this.merge({
      profession,
    });
  }
}
