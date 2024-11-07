import { Args, Query, Resolver } from '@nestjs/graphql';
import { GraphQLFields, IGraphQLFields } from 'src/shared/decorators';
import { CountryService } from './country.service';
import { CountriesArgs } from './dto';
import { Country, CountrySelect } from './models';

@Resolver(() => Country)
export class CountryResolver {
  constructor(private countryService: CountryService) {}

  @Query(() => [Country])
  async countries(
    @Args() args: CountriesArgs,
    @GraphQLFields() { fields }: IGraphQLFields<CountrySelect>,
  ): Promise<Country[]> {
    return this.countryService.findAll(args, fields);
  }
}
