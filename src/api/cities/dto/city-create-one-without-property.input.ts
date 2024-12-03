import { Field, InputType } from '@nestjs/graphql';

import { CityWhereUniqueInput } from '.';

@InputType()
export class CityCreateOneWithoutPropertyInput {
  @Field(() => CityWhereUniqueInput)
  connect: CityWhereUniqueInput;
}
