import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class EntityWhereUniqueInput {
  @Field(() => String)
  uuid: string;
}
