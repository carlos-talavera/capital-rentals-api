import { City } from '@/api/cities/models';
import { Entity } from '@/api/entities/models';
import { PropertyDetail } from '@/api/property-details/models';
import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Address {
  @Field(() => Int)
  id?: number;

  @Field(() => String)
  uuid?: string;

  @Field(() => String)
  street?: string;

  @Field(() => String)
  streetNumber?: string;

  @Field(() => String, { nullable: true })
  unitNumber?: string;

  @Field(() => String)
  neighborhood?: string;

  @Field(() => String)
  zipCode?: string;

  @Field(() => City)
  city?: City;

  @Field(() => [Entity])
  entities?: Entity[];

  @Field(() => [PropertyDetail])
  propertyDetails?: PropertyDetail[];

  @Field(() => GraphQLISODateTime)
  createdAt?: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt?: Date;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;
}
