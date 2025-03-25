import type { AddressCreateInput } from '@/api/addresses/dto';
import type { EntityCreateInput } from '@/api/entities/dto';
import type { EntitySelect } from '@/api/entities/models';
import type { ProfessionCreateOneWithoutEntitiesInput } from '@/api/professions/dto';
import type { AuthUser } from '@/shared/auth/models';
import { BaseMutation } from '@/shared/mutations/base';
import type { PrismaTransactionClient } from '@/shared/types';
import { getCreatorUuid } from '@/shared/utils';
import { EntityType, type Prisma } from '@prisma/client';
import { isEmpty } from 'lodash';

export class EntityCreateMutation extends BaseMutation<
  Prisma.EntityCreateInput,
  EntitySelect['select']
> {
  constructor(
    prisma: PrismaTransactionClient,
    data: Omit<EntityCreateInput, 'avatar' | 'address'>,
    select?: EntitySelect['select'],
    user?: AuthUser,
  ) {
    super(prisma, data, select, user);
  }

  public setAvatar(avatar: string): this {
    if (isEmpty(avatar)) {
      return this;
    }

    return this.merge({
      avatar,
    });
  }

  public setAgencyType(): this {
    return this.merge({
      type: EntityType.AGENCY,
    });
  }

  public setAgentType(): this {
    return this.merge({
      type: EntityType.AGENT,
    });
  }

  public setLeadType(): this {
    return this.merge({
      type: EntityType.LEAD,
    });
  }

  public setOwnerType(): this {
    return this.merge({
      type: EntityType.OWNER,
    });
  }

  public setAddress(address: AddressCreateInput): this {
    if (isEmpty(address)) {
      return this;
    }

    return this.merge({
      address: {
        create: address,
      },
    });
  }

  public setProfession(
    profession: ProfessionCreateOneWithoutEntitiesInput,
  ): this {
    if (isEmpty(profession)) {
      return this;
    }

    return this.merge({
      profession,
    });
  }

  public setCreatedBy(): this {
    return this.merge({
      createdBy: {
        connect: {
          uuid: getCreatorUuid(this.user),
        },
      },
    });
  }
}
