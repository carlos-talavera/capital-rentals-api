import { Field, InputType } from '@nestjs/graphql';

import { EntityWhereUniqueInput } from '.';

@InputType()
export class EntityCreateOneWithoutInterestsInput {
  @Field(() => EntityWhereUniqueInput)
  connect: EntityWhereUniqueInput;
}
