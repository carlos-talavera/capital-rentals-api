import { City } from '@/api/cities/models';
import { Entity } from '@/api/entities/models';
import { PropertyAccess } from '@/api/property-accesses/models';
import { PropertyDetail } from '@/api/property-details/models';
import { PropertyMedia } from '@/api/property-media/models';
import { Transaction } from '@/api/transactions/models';
import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { PropertyPurpose } from '@prisma/client';

@ObjectType()
export class Property {
  @Field(() => Int)
  id?: number;

  @Field(() => String)
  uuid?: string;

  @Field(() => String)
  code?: string;

  @Field(() => [PropertyPurpose])
  purposes?: PropertyPurpose[];

  @Field(() => Entity)
  owner?: Entity;

  @Field(() => [PropertyMedia])
  media?: PropertyMedia[];

  @Field(() => City)
  city?: City;

  @Field(() => PropertyDetail)
  details?: PropertyDetail;

  @Field(() => [Transaction])
  transactions?: Transaction[];

  @Field(() => [PropertyAccess])
  accesses?: PropertyAccess[];

  @Field(() => GraphQLISODateTime)
  createdAt?: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt?: Date;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;
}
