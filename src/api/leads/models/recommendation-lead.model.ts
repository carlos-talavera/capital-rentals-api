import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class RecommendationLead {
  @Field(() => String)
  name?: string;

  @Field(() => String)
  profession?: string;
}
