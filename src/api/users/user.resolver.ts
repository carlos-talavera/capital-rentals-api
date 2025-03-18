import { UserArgs, UsersArgs } from '@/api/users/dto';
import { User, UserSelect } from '@/api/users/models';
import { UserService } from '@/api/users/user.service';
import { AuthGuard } from '@/shared/auth/auth.guard';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
  Session,
} from '@/shared/decorators';
import { SessionWithMetadata } from '@/shared/types';
import { NotFoundException, UseGuards } from '@nestjs/common';
import { Args, Query, Resolver } from '@nestjs/graphql';

@Resolver(() => User)
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  @UseGuards(AuthGuard)
  @Query(() => User)
  public async user(
    @Args() args: UserArgs,
    @GraphQLFields() { fields }: IGraphQLFields<UserSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<User> {
    const response = await this.userService.findOne(
      args,
      fields,
      session.metadata,
    );

    if (!response) {
      throw new NotFoundException();
    }

    return response;
  }

  @UseGuards(AuthGuard)
  @Query(() => [User])
  public async users(
    @GraphQLWhere() @Args() args: UsersArgs,
    @GraphQLFields() { fields }: IGraphQLFields<UserSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<User[]> {
    return this.userService.findAll(args, fields, session.metadata);
  }
}
