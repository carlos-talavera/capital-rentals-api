import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { PropertyFurnishing, PropertyType } from '@prisma/client';

@ObjectType()
export class PropertyDetail {
  @Field(() => Int)
  id?: number;

  @Field(() => String)
  uuid?: string;

  @Field(() => PropertyType)
  type?: PropertyType;

  @Field(() => String, { nullable: true })
  address?: string;

  @Field(() => String, { nullable: true })
  description?: string;

  @Field(() => String, { nullable: true })
  neighborhood?: string;

  @Field(() => String, { nullable: true })
  zipCode?: string;

  @Field(() => Int, { nullable: true })
  bedrooms?: number;

  @Field(() => Int, { nullable: true })
  bathrooms?: number;

  @Field(() => Int, { nullable: true })
  squareMeters?: number;

  @Field(() => Int, { nullable: true })
  stories?: number;

  @Field(() => Int, { nullable: true })
  parkingSpots?: number;

  @Field(() => Int, { nullable: true })
  age?: number;

  @Field(() => PropertyFurnishing, { nullable: true })
  furnishing?: PropertyFurnishing;

  @Field(() => Boolean, { nullable: true })
  petFriendly?: boolean;

  @Field(() => Boolean, { nullable: true })
  airConditioning?: boolean;

  @Field(() => Boolean, { nullable: true })
  backyard?: boolean;

  @Field(() => Boolean, { nullable: true })
  frontYard?: boolean;

  @Field(() => Boolean, { nullable: true })
  garage?: boolean;

  @Field(() => Boolean, { nullable: true })
  terrace?: boolean;

  @Field(() => Boolean, { nullable: true })
  pool?: boolean;

  @Field(() => GraphQLISODateTime)
  createdAt?: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt?: Date;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;
}
