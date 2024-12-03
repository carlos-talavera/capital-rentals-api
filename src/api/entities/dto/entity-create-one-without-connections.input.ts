import { Field, InputType } from '@nestjs/graphql';

import { EntityWhereUniqueInput } from '.';

@InputType()
export class EntityCreateOneWithoutConnectionsInput {
  @Field(() => EntityWhereUniqueInput)
  connect: EntityWhereUniqueInput;
}
