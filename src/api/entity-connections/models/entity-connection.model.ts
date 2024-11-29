import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { ConnectionType, InviteStatus } from '@prisma/client';
import { Entity } from 'src/api/entities/models';

@ObjectType()
export class EntityConnection {
  @Field(() => Int)
  id?: number;

  @Field(() => String)
  uuid?: string;

  @Field(() => InviteStatus)
  status?: InviteStatus;

  @Field(() => ConnectionType)
  type?: ConnectionType;

  @Field(() => Entity)
  entity?: Entity;

  @Field(() => Entity)
  entityOf?: Entity;

  @Field(() => GraphQLISODateTime)
  createdAt?: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt?: Date;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;
}
