import { CountryOrderByInput, CountryWhereInput } from '@/api/countries/dto';
import { ArgsType, Field } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@ArgsType()
export class CountriesArgs {
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => CountryOrderByInput)
  @Field(() => [CountryOrderByInput], { nullable: true })
  orderBy?: CountryOrderByInput[];

  @IsOptional()
  @ValidateNested()
  @Type(() => CountryWhereInput)
  @Field(() => CountryWhereInput, { nullable: true })
  where?: CountryWhereInput;
}
