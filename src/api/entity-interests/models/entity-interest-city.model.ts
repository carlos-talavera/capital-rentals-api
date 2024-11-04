import { Field, GraphQLISODateTime, ObjectType } from '@nestjs/graphql';
import { City } from 'src/api/cities/models';

@ObjectType()
export class EntityInterestCity {
  @Field(() => City)
  cities?: number;

  @Field(() => GraphQLISODateTime)
  createdAt?: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt?: Date;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;
}
