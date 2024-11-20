import { Field, InputType } from '@nestjs/graphql';

import { EntityWhereUniqueInput } from '.';

@InputType()
export class EntityCreateNestedOneWithoutConnectionOfInput {
  @Field(() => EntityWhereUniqueInput)
  connect: EntityWhereUniqueInput;
}
