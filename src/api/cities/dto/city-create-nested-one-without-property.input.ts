import { Field, InputType } from '@nestjs/graphql';

import { CityWhereUniqueInput } from './';

@InputType()
export class CityCreateNestedOneWithoutPropertyInput {
  @Field(() => CityWhereUniqueInput)
  connect: CityWhereUniqueInput;
}
