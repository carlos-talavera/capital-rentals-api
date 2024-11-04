import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { PropertyFurnishing, PropertyType } from 'src/shared/types';

@ObjectType()
export class PropertyDetail {
  @Field(() => Int)
  id?: number;

  @Field()
  uuid?: string;

  @Field(() => PropertyType)
  type?: PropertyType;

  @Field({ nullable: true })
  neighborhood?: string;

  @Field({ nullable: true })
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
  price?: number;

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
