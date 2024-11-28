import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { InviteStatus } from '@prisma/client';
import { Entity } from 'src/api/entities/models';
import { Property } from 'src/api/properties/models';

@ObjectType()
export class PropertyAccess {
  @Field(() => Int)
  id?: number;

  @Field(() => String)
  uuid?: string;

  @Field(() => InviteStatus)
  status?: InviteStatus;

  @Field(() => Property)
  property?: Property;

  @Field(() => Entity)
  agent?: Entity;

  @Field(() => GraphQLISODateTime)
  createdAt?: string;

  @Field(() => GraphQLISODateTime)
  updatedAt?: string;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: string;
}
