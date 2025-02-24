import type {
  UserCreateInput,
  UserUpdateInput,
  UserWhereInput,
  UserWhereUniqueInput,
} from '@/api/users/dto';
import { UserQuery } from '@/api/users/user.query';
import type { AuthUser } from '@/shared/auth/models';
import { Errors } from '@/shared/constants';
import type { PrismaTransactionClient } from '@/shared/types';
import { checkRecordExistence } from '@/shared/utils';
import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { GraphQLError } from 'graphql';

export class UserValidator {
  public async ensureIsCreatable(
    prisma: PrismaTransactionClient,
    data: UserCreateInput,
  ): Promise<void> {
    await this.checkUserUniqueness(prisma, data);

    if (!data.invitedBy) return;

    const invitedByExists = await prisma.user.findUnique({
      where: { uuid: data.invitedBy.connect.uuid },
      select: { uuid: true },
    });

    if (invitedByExists) {
      throw new NotFoundException('The user who invited you does not exist');
    }
  }

  public async ensureIsUpdatable(
    prisma: PrismaTransactionClient,
    where: UserWhereUniqueInput,
    user: AuthUser,
    data: UserUpdateInput,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'user', where.uuid);

    if (user.uuid !== where.uuid) {
      throw new ForbiddenException('You cannot update this user');
    }

    await this.checkUserUniqueness(prisma, data, user);
  }

  private async checkUserUniqueness(
    prisma: PrismaTransactionClient,
    data: UserCreateInput | UserUpdateInput,
    user?: AuthUser,
  ): Promise<void> {
    const where: UserWhereInput = user ? { uuid: { not: user.uuid } } : {};

    const query = new UserQuery(['uuid'], where, null);

    query.filterByUnique(data);

    const userExists = await prisma.user.findFirst(query.build());

    if (userExists) {
      throw new GraphQLError(Errors.USER_ALREADY_EXISTS.message, {
        extensions: {
          code: Errors.USER_ALREADY_EXISTS.code,
        },
      });
    }
  }
}
