import { Entity } from '@/api/entities/models';
import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { Language } from '@prisma/client';

@ObjectType()
export class User {
  @Field(() => Int)
  id?: number;

  @Field(() => String)
  uuid?: string;

  @Field(() => String)
  emailPasswordId?: string;

  @Field(() => String)
  username?: string;

  @Field(() => String)
  email?: string;

  @Field(() => Boolean)
  isVerified?: boolean;

  @Field(() => Language)
  language?: Language;

  @Field(() => Entity)
  entity?: Entity;

  @Field(() => User, { nullable: true })
  invitedBy?: User;

  @Field(() => [User])
  invites?: User[];

  @Field(() => GraphQLISODateTime)
  createdAt?: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt?: Date;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;
}
