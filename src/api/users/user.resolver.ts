import { NotFoundException } from '@nestjs/common';
import { Args, Query, Resolver } from '@nestjs/graphql';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
} from 'src/shared/decorators';
import { UserArgs, UsersArgs } from './dto';
import { User, UserSelect } from './models';
import { UserService } from './user.service';

@Resolver(() => User)
export class UserResolver {
  constructor(private userService: UserService) {}

  @Query(() => User)
  async user(
    @GraphQLWhere() @Args() args: UserArgs,
    @GraphQLFields() { fields }: IGraphQLFields<UserSelect>,
  ): Promise<User> {
    const response = await this.userService.findOne(args, fields);

    if (!response) {
      throw new NotFoundException();
    }

    return response;
  }

  @Query(() => [User])
  async users(
    @GraphQLWhere() @Args() args: UsersArgs,
    @GraphQLFields() { fields }: IGraphQLFields<UserSelect>,
  ): Promise<User[]> {
    return this.userService.findAll(args, fields);
  }
}
