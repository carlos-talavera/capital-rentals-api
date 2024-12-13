import { CountryOrderByInput, CountryWhereInput } from '@/api/countries/dto';
import { ArgsType, Field } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

@ArgsType()
export class CountriesArgs {
  @IsOptional()
  @Field(() => CountryOrderByInput, { nullable: true })
  orderBy?: CountryOrderByInput;

  @IsOptional()
  @Field(() => CountryWhereInput, { nullable: true })
  where?: CountryWhereInput;
}
