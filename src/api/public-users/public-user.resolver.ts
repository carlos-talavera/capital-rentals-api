import { PublicUserArgs } from '@/api/public-users/dto';
import { PublicUser, PublicUserSelect } from '@/api/public-users/models';
import { PublicUserService } from '@/api/public-users/public-user.service';
import { GraphQLFields, IGraphQLFields } from '@/shared/decorators';
import { NotFoundException } from '@nestjs/common';
import { Args, Query, Resolver } from '@nestjs/graphql';

@Resolver(() => PublicUser)
export class PublicUserResolver {
  constructor(private readonly publicUserService: PublicUserService) {}

  @Query(() => PublicUser)
  public async publicUser(
    @Args() args: PublicUserArgs,
    @GraphQLFields() { fields }: IGraphQLFields<PublicUserSelect>,
  ): Promise<PublicUser> {
    const response = await this.publicUserService.findOne(args, fields);

    if (!response) {
      throw new NotFoundException();
    }

    return response;
  }
}
