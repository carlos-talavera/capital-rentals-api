import { Address } from '@/api/addresses/models';
import { Entity } from '@/api/entities/models';
import { EntityConnection } from '@/api/entity-connections/models';
import { LeadInterest } from '@/api/lead-interests/models';
import { Offer } from '@/api/offers/models';
import { Profession } from '@/api/professions/models';
import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { EntityType } from '@prisma/client';

@ObjectType()
export class Lead {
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

  @Field(() => Entity, { nullable: true })
  createdBy?: Entity;

  @Field(() => Address, { nullable: true })
  address?: Address;

  @Field(() => Profession, { nullable: true })
  profession?: Profession;

  @Field(() => [LeadInterest])
  interests?: LeadInterest[];

  @Field(() => [Offer])
  offers?: Offer[];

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
