import { Field, InputType } from '@nestjs/graphql';

import { UserWhereUniqueInput } from '.';

@InputType()
export class UserCreateOneWithoutInvitesInput {
  @Field(() => UserWhereUniqueInput)
  connect: UserWhereUniqueInput;
}
