import { Field, InputType } from '@nestjs/graphql';

import { UserWhereUniqueInput } from './';

@InputType()
export class UserCreateNestedOneWithoutContactsInput {
  @Field(() => UserWhereUniqueInput)
  connect: UserWhereUniqueInput;
}
