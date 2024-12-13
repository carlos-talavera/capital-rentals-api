import { UserArgs, UsersArgs } from '@/api/users/dto';
import { User, UserSelect } from '@/api/users/models';
import { UserService } from '@/api/users/user.service';
import { AuthUser } from '@/shared/auth/models';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
} from '@/shared/decorators';
import { NotFoundException } from '@nestjs/common';
import { Args, Query, Resolver } from '@nestjs/graphql';

@Resolver(() => User)
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  @Query(() => User)
  public async user(
    @Args() args: UserArgs,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<UserSelect>,
  ): Promise<User> {
    const response = await this.userService.findOne(args, fields, user);

    if (!response) {
      throw new NotFoundException();
    }

    return response;
  }

  @Query(() => [User])
  public async users(
    @GraphQLWhere() @Args() args: UsersArgs,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<UserSelect>,
  ): Promise<User[]> {
    return this.userService.findAll(args, fields, user);
  }
}
