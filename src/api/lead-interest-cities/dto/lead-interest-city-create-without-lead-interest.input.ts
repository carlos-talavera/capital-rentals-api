import { Field, InputType } from '@nestjs/graphql';
import { CityCreateNestedOneWithoutLeadInterestCitiesInput } from 'src/api/cities/dto';

@InputType()
export class LeadInterestCityCreateWithoutLeadInterestInput {
  @Field(() => CityCreateNestedOneWithoutLeadInterestCitiesInput)
  city: CityCreateNestedOneWithoutLeadInterestCitiesInput;
}
