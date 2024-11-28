import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { EntityType } from '@prisma/client';
import { EntityConnection } from 'src/api/entity-connections/models';
import { LeadInterest } from 'src/api/lead-interests/models';
import { Profession } from 'src/api/professions/models';
import { Property } from 'src/api/properties/models';
import { PropertyAccess } from 'src/api/property-accesses/models';
import { User } from 'src/api/users/models';

@ObjectType()
export class Entity {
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

  @Field(() => [Entity])
  entities?: Entity[];

  @Field(() => Profession)
  profession?: Profession;

  @Field(() => User)
  user?: User;

  @Field(() => [PropertyAccess])
  accesses?: PropertyAccess[];

  @Field(() => [LeadInterest])
  interests?: LeadInterest[];

  @Field(() => [Property])
  properties?: Property[];

  @Field(() => [EntityConnection])
  connections?: EntityConnection[];

  @Field(() => [EntityConnection])
  connectionOf?: EntityConnection[];

  @Field(() => GraphQLISODateTime)
  createdAt?: string;

  @Field(() => GraphQLISODateTime)
  updatedAt?: string;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: string;
}
