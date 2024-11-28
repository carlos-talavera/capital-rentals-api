import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { State } from 'src/api/states/models';

@ObjectType()
export class Country {
  @Field(() => Int)
  id?: number;

  @Field(() => String)
  uuid?: string;

  @Field(() => String)
  name?: string;

  @Field(() => [State])
  states?: State[];

  @Field(() => GraphQLISODateTime)
  createdAt?: string;

  @Field(() => GraphQLISODateTime)
  updatedAt?: string;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: string;
}
