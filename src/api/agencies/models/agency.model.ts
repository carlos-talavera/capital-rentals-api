import { Address } from '@/api/addresses/models';
import { EntityConnection } from '@/api/entity-connections/models';
import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { EntityType } from '@prisma/client';

@ObjectType()
export class Agency {
  @Field(() => Int)
  id?: number;

  @Field(() => String)
  uuid?: string;

  @Field(() => String)
  firstName?: string;

  @Field(() => String)
  lastName?: string;

  @Field(() => String)
  email?: string;

  @Field(() => String)
  phone?: string;

  @Field(() => EntityType)
  type?: EntityType;

  @Field(() => String, { nullable: true })
  avatar?: string;

  @Field(() => String)
  identityNumber?: string;

  @Field(() => Address)
  address?: Address;

  @Field(() => [EntityConnection])
  connections?: EntityConnection[];

  @Field(() => [EntityConnection])
  connectionOf?: EntityConnection[];

  @Field(() => GraphQLISODateTime)
  createdAt?: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt?: Date;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;
}
