import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { AuthUser } from 'src/shared/auth/models';
import { PrismaService } from 'src/shared/modules';
import { PrismaTransactionClient } from 'src/shared/types';
import { checkRecordExistence } from 'src/shared/utils';
import {
  UserArgs,
  UserCreateInput,
  UsersArgs,
  UserWhereUniqueInput,
} from './dto';
import { User, UserSelect } from './models';
import { UserQuery } from './user.query';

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
    const userExists = await prisma.user.findUnique({
      where: { email: data.email },
      select: { uuid: true },
    });

    if (userExists) {
      throw new ConflictException('User already exists');
    }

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
  ): Promise<void> {
    await checkRecordExistence(prisma, 'user', where.uuid);

    if (user.entity.uuid !== where.uuid) {
      throw new ForbiddenException('You cannot update this user');
    }
  }
}
