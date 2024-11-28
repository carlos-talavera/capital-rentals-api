import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { State } from 'src/api/states/models';

@ObjectType()
export class City {
  @Field(() => Int)
  id?: number;

  @Field(() => String)
  uuid?: string;

  @Field(() => String)
  name?: string;

  @Field(() => State)
  state?: State;

  @Field(() => GraphQLISODateTime)
  createdAt?: string;

  @Field(() => GraphQLISODateTime)
  updatedAt?: string;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: string;
}
