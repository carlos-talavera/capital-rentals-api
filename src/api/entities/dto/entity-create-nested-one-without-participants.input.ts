import { Field, InputType } from '@nestjs/graphql';

import { EntityWhereUniqueInput } from './';

@InputType()
export class EntityCreateNestedOneWithoutParticipantsInput {
  @Field(() => EntityWhereUniqueInput)
  connect: EntityWhereUniqueInput;
}
