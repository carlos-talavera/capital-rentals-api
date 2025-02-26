import type { EntityUpdateInput } from '@/api/entities/dto';
import type { EntitySelect } from '@/api/entities/models';
import type { ProfessionUpdateOneWithoutEntitiesInput } from '@/api/professions/dto';
import type { AuthUser } from '@/shared/auth/models';
import { BaseMutation } from '@/shared/mutations/base';
import type { PrismaTransactionClient } from '@/shared/types';
import { type Prisma } from '@prisma/client';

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
    super(prisma, data, select, user);
  }

  public setAvatar(avatar: string): this {
    return this.merge({
      avatar,
    });
  }

  public setAddress(address: EntityUpdateInput['address']): this {
    return this.merge({
      address: {
        update: {
          data: address,
        },
      },
    });
  }

  public setProfession(
    profession: ProfessionUpdateOneWithoutEntitiesInput,
  ): this {
    return this.merge({
      profession,
    });
  }
}
