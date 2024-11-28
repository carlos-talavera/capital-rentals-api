import { Field, GraphQLISODateTime, ObjectType } from '@nestjs/graphql';
import { City } from 'src/api/cities/models';

@ObjectType()
export class LeadInterestCity {
  @Field(() => City)
  city?: City;

  @Field(() => GraphQLISODateTime)
  createdAt?: string;

  @Field(() => GraphQLISODateTime)
  updatedAt?: string;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: string;
}
