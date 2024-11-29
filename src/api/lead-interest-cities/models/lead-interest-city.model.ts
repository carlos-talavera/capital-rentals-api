import { Field, GraphQLISODateTime, ObjectType } from '@nestjs/graphql';
import { City } from 'src/api/cities/models';

@ObjectType()
export class LeadInterestCity {
  @Field(() => City)
  city?: City;

  @Field(() => GraphQLISODateTime)
  createdAt?: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt?: Date;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;
}
