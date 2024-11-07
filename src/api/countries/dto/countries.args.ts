import { ArgsType, Field } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';
import { CountryOrderByInput } from './country-order-by.input';
import { CountryWhereInput } from './country-where.input';

@ArgsType()
export class CountriesArgs {
  @IsOptional()
  @Field(() => CountryOrderByInput, { nullable: true })
  orderBy?: CountryOrderByInput;

  @IsOptional()
  @Field(() => CountryWhereInput, { nullable: true })
  where?: CountryWhereInput;
}
