import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { EntityType } from '@prisma/client';
import { Entity } from 'src/api/entities/models';
import { EntityConnection } from 'src/api/entity-connections/models';
import { Profession } from 'src/api/professions/models';
import { PropertyAccess } from 'src/api/property-accesses/models';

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
  email?: string;

  @Field(() => String)
  phone?: string;

  @Field(() => EntityType)
  type?: EntityType;

  @Field(() => String, { nullable: true })
  avatar?: string;

  @Field(() => [Entity])
  entities?: Entity[];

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
