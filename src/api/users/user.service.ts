import { ConflictException, Injectable } from '@nestjs/common';
import { AuthUser } from 'src/shared/auth/models';
import { PrismaService } from 'src/shared/modules';
import { PrismaTransactionClient } from 'src/shared/types';
import { checkRecordExistence } from 'src/shared/utils';
import { UserArgs, UsersArgs } from './dto';
import { User, UserSelect } from './models';
import { UserQuery } from './user.query';

@Injectable()
export class UserService {
  constructor(private prismaService: PrismaService) {}

  async findOne(
    { where }: UserArgs,
    { select }: UserSelect,
    user: AuthUser,
  ): Promise<User> {
    const query = new UserQuery(select, where, user);
    query.filterByNonDeleted();

    return this.prismaService.user.findFirst(query.build());
  }

  async findAll(
    { where, ...args }: UsersArgs,
    { select }: UserSelect,
    user: AuthUser,
  ): Promise<User[]> {
    const query = new UserQuery(select, where, user, args);
    query.filterByNonDeleted();

    return this.prismaService.user.findMany(query.build());
  }

  async ensureUserIsCreatable(
    prisma: PrismaTransactionClient,
    email: string,
  ): Promise<void> {
    const userExists = await prisma.user.findUnique({
      where: { email },
    });

    if (userExists) {
      throw new ConflictException('User already exists');
    }
  }

  async ensureUserIsUpdatable(
    prisma: PrismaTransactionClient,
    uuid: string,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'user', uuid);
  }
}
