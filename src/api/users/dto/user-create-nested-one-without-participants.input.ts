import { Field, InputType } from '@nestjs/graphql';

import { UserWhereUniqueInput } from './';

@InputType()
export class UserCreateNestedOneWithoutParticipantsInput {
  @Field(() => UserWhereUniqueInput)
  connect: UserWhereUniqueInput;
}
