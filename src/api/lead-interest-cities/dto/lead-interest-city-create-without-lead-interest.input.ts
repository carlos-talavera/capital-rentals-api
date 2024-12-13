import { CityCreateOneWithoutLeadInterestCitiesInput } from '@/api/cities/dto';
import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class LeadInterestCityCreateWithoutLeadInterestInput {
  @Field(() => CityCreateOneWithoutLeadInterestCitiesInput)
  city: CityCreateOneWithoutLeadInterestCitiesInput;
}
