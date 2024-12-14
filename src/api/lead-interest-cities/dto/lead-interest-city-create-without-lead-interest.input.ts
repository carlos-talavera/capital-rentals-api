import { CityCreateOneWithoutLeadInterestCitiesInput } from '@/api/cities/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@InputType()
export class LeadInterestCityCreateWithoutLeadInterestInput {
  @ValidateNested()
  @Type(() => CityCreateOneWithoutLeadInterestCitiesInput)
  @Field(() => CityCreateOneWithoutLeadInterestCitiesInput)
  city: CityCreateOneWithoutLeadInterestCitiesInput;
}
