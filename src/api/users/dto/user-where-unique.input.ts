import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class UserWhereUniqueInput {
  @Field()
  uuid: string;
}
