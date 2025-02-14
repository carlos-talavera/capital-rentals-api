import {
  UserArgs,
  UserCreateInput,
  UsersArgs,
  UserUpdateInput,
  UserWhereInput,
  UserWhereUniqueInput,
} from '@/api/users/dto';
import { User, UserSelect } from '@/api/users/models';
import { UserQuery } from '@/api/users/user.query';
import { AuthUser } from '@/shared/auth/models';
import { Errors } from '@/shared/constants';
import { PrismaService } from '@/shared/modules';
import { PrismaTransactionClient } from '@/shared/types';
import { checkRecordExistence } from '@/shared/utils';
import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { GraphQLError } from 'graphql';

@Injectable()
export class UserService {
  constructor(private readonly prismaService: PrismaService) {}

  public async findOne(
    { where }: UserArgs,
    { select }: UserSelect,
    user: AuthUser,
  ): Promise<User> {
    const query = new UserQuery(select, where, user);

    return this.prismaService.user.findFirst(query.build());
  }

  public async findAll(
    { where, ...args }: UsersArgs,
    { select }: UserSelect,
    user: AuthUser,
  ): Promise<User[]> {
    const query = new UserQuery(select, where, user, args);

    return this.prismaService.user.findMany(query.build());
  }

  public async ensureUserIsCreatable(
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

  public async ensureUserIsUpdatable(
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
