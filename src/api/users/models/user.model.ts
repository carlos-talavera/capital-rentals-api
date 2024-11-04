import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { Entity } from 'src/api/entities/models';
import { Property } from 'src/api/properties/models';

@ObjectType()
export class User {
  @Field(() => Int)
  id?: number;

  @Field()
  uuid?: string;

  @Field()
  username?: string;

  @Field()
  email?: string;

  @Field()
  isVerified?: boolean;

  @Field(() => [Entity])
  contacts?: Entity[];

  @Field(() => [Property])
  properties?: Property[];

  @Field(() => GraphQLISODateTime)
  createdAt?: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt?: Date;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;
}
