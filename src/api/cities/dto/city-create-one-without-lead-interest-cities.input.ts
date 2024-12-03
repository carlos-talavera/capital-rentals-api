import { Field, InputType } from '@nestjs/graphql';

import { CityWhereUniqueInput } from '.';

@InputType()
export class CityCreateOneWithoutLeadInterestCitiesInput {
  @Field(() => CityWhereUniqueInput)
  connect: CityWhereUniqueInput;
}
