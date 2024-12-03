import { Field, InputType } from '@nestjs/graphql';
import { CityCreateOneWithoutLeadInterestCitiesInput } from 'src/api/cities/dto';

@InputType()
export class LeadInterestCityCreateWithoutLeadInterestInput {
  @Field(() => CityCreateOneWithoutLeadInterestCitiesInput)
  city: CityCreateOneWithoutLeadInterestCitiesInput;
}
