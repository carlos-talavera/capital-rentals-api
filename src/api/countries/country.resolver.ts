import { CountryService } from '@/api/countries/country.service';
import { CountriesArgs } from '@/api/countries/dto';
import { Country, CountrySelect } from '@/api/countries/models';
import { AuthUser } from '@/shared/auth/models';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
} from '@/shared/decorators';
import { Args, Query, Resolver } from '@nestjs/graphql';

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
