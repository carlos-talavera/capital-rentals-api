import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Profession {
  @Field(() => Int)
  id?: number;

  @Field(() => String)
  uuid?: string;

  @Field(() => String)
  name?: string;

  @Field(() => GraphQLISODateTime)
  createdAt?: string;

  @Field(() => GraphQLISODateTime)
  updatedAt?: string;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: string;
}
