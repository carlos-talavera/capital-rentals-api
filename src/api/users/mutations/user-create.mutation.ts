import { EntityCreateMutation } from '@/api/entities/mutations';
import type { ProfessionCreateOneWithoutEntitiesInput } from '@/api/professions/dto';
import type { UserCreateInput } from '@/api/users/dto';
import type { UserSelect } from '@/api/users/models';
import { BaseMutation } from '@/shared/mutations/base';
import type { PrismaTransactionClient } from '@/shared/types';
import type { Prisma } from '@prisma/client';

export class UserCreateMutation extends BaseMutation<
  Prisma.UserCreateInput,
  UserSelect['select']
> {
  private realtorProfession: ProfessionCreateOneWithoutEntitiesInput;

  constructor(
    prisma: PrismaTransactionClient,
    {
      profession,
      ...data
    }: Omit<UserCreateInput, 'entity' | 'password' | 'invitedBy'> & {
      profession: ProfessionCreateOneWithoutEntitiesInput;
    },
    select?: UserSelect['select'],
  ) {
    super(prisma, { ...data, isVerified: true }, select);
    // TODO: change isVerified value when we have a verification process

    this.realtorProfession = profession;
  }

  public setEntity(entity: UserCreateInput['entity']): this {
    const { address, ...entityData } = entity;

    const entityMutation = new EntityCreateMutation(this.prisma, entityData);

    entityMutation
      .setAgentType()
      .setAddress(address)
      .setProfession(this.realtorProfession);

    return this.merge({
      entity: {
        create: entityMutation.build().data,
      },
    });
  }

  // TODO: implement setInvitedBy
}
