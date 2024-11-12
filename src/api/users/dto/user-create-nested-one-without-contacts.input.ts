import { Field, InputType } from '@nestjs/graphql';

import { UserWhereUniqueInput } from './';

@InputType()
export class UserCreateOneWithoutContactsInput {
  @Field(() => UserWhereUniqueInput)
  connect: UserWhereUniqueInput;
}
