import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { Entity } from 'src/api/entities/models';

@ObjectType()
export class User {
  @Field(() => Int)
  id?: number;

  @Field(() => String)
  uuid?: string;

  @Field(() => String)
  username?: string;

  @Field(() => String)
  email?: string;

  @Field(() => Boolean)
  isVerified?: boolean;

  @Field(() => Entity)
  entity?: Entity;

  @Field(() => User, { nullable: true })
  invitedBy?: User;

  @Field(() => [User])
  invites?: User[];

  @Field(() => GraphQLISODateTime)
  createdAt?: string;

  @Field(() => GraphQLISODateTime)
  updatedAt?: string;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: string;
}
