import { CityService } from '@/api/cities/city.service';
import { CitiesArgs } from '@/api/cities/dto';
import { City, CitySelect } from '@/api/cities/models';
import { AuthUser } from '@/shared/auth/models';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
} from '@/shared/decorators';
import { Args, Query, Resolver } from '@nestjs/graphql';

@Resolver(() => City)
export class CityResolver {
  constructor(private readonly cityService: CityService) {}

  @Query(() => [City])
  public async cities(
    @GraphQLWhere() @Args() args: CitiesArgs,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<CitySelect>,
  ): Promise<City[]> {
    if (!args?.where?.state?.id) {
      throw new Error('You must provide a state id');
    }

    return this.cityService.findAll(args, fields, user);
  }
}
