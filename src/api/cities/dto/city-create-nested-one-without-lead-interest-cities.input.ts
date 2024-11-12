import { Field, InputType } from '@nestjs/graphql';

import { CityWhereUniqueInput } from './';

@InputType()
export class CityCreateNestedOneWithoutLeadInterestCitiesInput {
  @Field(() => CityWhereUniqueInput)
  connect: CityWhereUniqueInput;
}
