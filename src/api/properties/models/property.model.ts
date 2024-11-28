import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { City } from 'src/api/cities/models';
import { Entity } from 'src/api/entities/models';
import { PropertyAccess } from 'src/api/property-accesses/models';
import { PropertyDetail } from 'src/api/property-details/models';
import { PropertyMedia } from 'src/api/property-media/models';
import { Transaction } from 'src/api/transactions/models';

@ObjectType()
export class Property {
  @Field(() => Int)
  id?: number;

  @Field(() => String)
  uuid?: string;

  @Field(() => String)
  address?: string;

  @Field(() => String)
  description?: string;

  @Field(() => String)
  code?: string;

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
  createdAt?: string;

  @Field(() => GraphQLISODateTime)
  updatedAt?: string;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: string;
}
