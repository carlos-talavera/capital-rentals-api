import { UserArgs, UsersArgs } from '@/api/users/dto';
import { User, UserSelect } from '@/api/users/models';
import { UserQuery } from '@/api/users/user.query';
import { AuthUser } from '@/shared/auth/models';
import { PrismaService } from '@/shared/modules';
import { Injectable } from '@nestjs/common';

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
}
