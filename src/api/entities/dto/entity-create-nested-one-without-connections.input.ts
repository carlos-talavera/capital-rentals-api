import { Field, InputType } from '@nestjs/graphql';

import { EntityWhereUniqueInput } from './';

@InputType()
export class EntityCreateNestedOneWithoutConnectionsInput {
  @Field(() => EntityWhereUniqueInput)
  connect: EntityWhereUniqueInput;
}
