import { Field, InputType } from '@nestjs/graphql';

import { EntityWhereUniqueInput } from './';

@InputType()
export class EntityCreateNestedOneWithoutAccessesInput {
  @Field(() => EntityWhereUniqueInput)
  connect: EntityWhereUniqueInput;
}
