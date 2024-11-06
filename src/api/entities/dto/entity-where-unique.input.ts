import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class EntityWhereUniqueInput {
  @Field()
  uuid: string;
}
