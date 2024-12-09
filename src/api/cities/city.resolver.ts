import { Args, Query, Resolver } from '@nestjs/graphql';
import { AuthUser } from 'src/shared/auth/models';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
} from 'src/shared/decorators';
import { CityService } from './city.service';
import { CitiesArgs } from './dto';
import { City, CitySelect } from './models';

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
