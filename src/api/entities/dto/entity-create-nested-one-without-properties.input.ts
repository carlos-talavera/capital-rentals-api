import { Field, InputType } from '@nestjs/graphql';

import { EntityWhereUniqueInput } from './';

@InputType()
export class EntityCreateNestedOneWithoutPropertiesInput {
  @Field(() => EntityWhereUniqueInput)
  connect: EntityWhereUniqueInput;
}
