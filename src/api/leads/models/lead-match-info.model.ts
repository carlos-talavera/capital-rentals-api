import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class LeadMatchInfo {
  @Field(() => String)
  name?: string;

  @Field(() => String)
  profession?: string;
}
