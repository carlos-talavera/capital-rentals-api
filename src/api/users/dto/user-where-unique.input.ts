import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class UserWhereUniqueInput {
  @Field(() => String)
  uuid: string;
}
