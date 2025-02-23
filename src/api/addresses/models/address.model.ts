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

  @Field(() => String, { nullable: true })
  street?: string;

  @Field(() => String, { nullable: true })
  streetNumber?: string;

  @Field(() => String, { nullable: true })
  unitNumber?: string;

  @Field(() => String, { nullable: true })
  neighborhood?: string;

  @Field(() => String, { nullable: true })
  zipCode?: string;

  @Field(() => City, { nullable: true })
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
