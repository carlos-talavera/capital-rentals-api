import { Field, InputType } from '@nestjs/graphql';

import { UserWhereUniqueInput } from './';

@InputType()
export class UserCreateNestedOneWithoutInvitesInput {
  @Field(() => UserWhereUniqueInput)
  connect: UserWhereUniqueInput;
}
