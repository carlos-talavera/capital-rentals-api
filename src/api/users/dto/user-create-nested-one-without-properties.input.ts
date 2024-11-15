import { Field, InputType } from '@nestjs/graphql';

import { UserWhereUniqueInput } from './';

@InputType()
export class UserCreateNestedOneWithoutPropertiesInput {
  @Field(() => UserWhereUniqueInput)
  connect: UserWhereUniqueInput;
}
