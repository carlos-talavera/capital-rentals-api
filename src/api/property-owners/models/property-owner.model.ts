import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { EntityType } from '@prisma/client';
import { Entity } from 'src/api/entities/models';
import { EntityConnection } from 'src/api/entity-connections/models';
import { Profession } from 'src/api/professions/models';
import { Property } from 'src/api/properties/models';
import { User } from 'src/api/users/models';

@ObjectType()
export class PropertyOwner {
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

  @Field(() => Entity, { nullable: true })
  createdBy?: Entity;

  @Field(() => Profession)
  profession?: Profession;

  @Field(() => User)
  user?: User;

  @Field(() => [Property])
  properties?: Property[];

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
