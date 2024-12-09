import { Args, Query, Resolver } from '@nestjs/graphql';
import { AuthUser } from 'src/shared/auth/models';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
} from 'src/shared/decorators';
import { CountryService } from './country.service';
import { CountriesArgs } from './dto';
import { Country, CountrySelect } from './models';

@Resolver(() => Country)
export class CountryResolver {
  constructor(private readonly countryService: CountryService) {}

  @Query(() => [Country])
  public async countries(
    @GraphQLWhere() @Args() args: CountriesArgs,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<CountrySelect>,
  ): Promise<Country[]> {
    return this.countryService.findAll(args, fields, user);
  }
}
