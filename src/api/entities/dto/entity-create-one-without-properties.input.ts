import { Field, InputType } from '@nestjs/graphql';

import { EntityWhereUniqueInput } from '.';

@InputType()
export class EntityCreateOneWithoutPropertiesInput {
  @Field(() => EntityWhereUniqueInput)
  connect: EntityWhereUniqueInput;
}
