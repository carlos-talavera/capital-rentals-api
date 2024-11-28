import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { InviteStatus } from '@prisma/client';
import { Entity } from 'src/api/entities/models';

@ObjectType()
export class EntityConnection {
  @Field(() => Int)
  id?: number;

  @Field(() => String)
  uuid?: string;

  @Field(() => InviteStatus)
  status?: InviteStatus;

  @Field(() => Entity)
  entity?: Entity;

  @Field(() => Entity)
  entityOf?: Entity;

  @Field(() => GraphQLISODateTime)
  createdAt?: string;

  @Field(() => GraphQLISODateTime)
  updatedAt?: string;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: string;
}
