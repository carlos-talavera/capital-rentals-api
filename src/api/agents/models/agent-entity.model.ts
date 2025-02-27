import { Address } from '@/api/addresses/models';
import { Entity } from '@/api/entities/models';
import { EntityConnection } from '@/api/entity-connections/models';
import { Profession } from '@/api/professions/models';
import { PropertyAccess } from '@/api/property-accesses/models';
import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { EntityType } from '@prisma/client';

@ObjectType()
export class AgentEntity {
  @Field(() => Int)
  id?: number;

  @Field(() => String)
  uuid?: string;

  @Field(() => String)
  firstName?: string;

  @Field(() => String)
  lastName?: string;

  @Field(() => String)
  fullName?: string;

  @Field(() => String, { nullable: true })
  email?: string;

  @Field(() => String)
  phone?: string;

  @Field(() => EntityType)
  type?: EntityType;

  @Field(() => String, { nullable: true })
  avatar?: string;

  @Field(() => String, { nullable: true })
  identityNumber?: string;

  @Field(() => [Entity])
  entities?: Entity[];

  @Field(() => Address, { nullable: true })
  address?: Address;

  @Field(() => Profession)
  profession?: Profession;

  @Field(() => [PropertyAccess])
  accesses?: PropertyAccess[];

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
