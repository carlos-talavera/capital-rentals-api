import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class LeadMatchInfo {
  @Field(() => String)
  uuid?: string;

  @Field(() => String)
  name?: string;

  @Field(() => String, { nullable: true })
  avatar?: string;

  @Field(() => String)
  profession?: string;
}
