import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { ResidentialPropertyType } from '@prisma/client';

@ObjectType()
export class ResidentialPropertyDetail {
  @Field(() => Int)
  id?: number;

  @Field(() => String)
  uuid?: string;

  @Field(() => ResidentialPropertyType, { nullable: true })
  type?: ResidentialPropertyType;

  @Field(() => Int, { nullable: true })
  bedrooms?: number;

  @Field(() => Int, { nullable: true })
  bathrooms?: number;

  @Field(() => Int, { nullable: true })
  closets?: number;

  @Field(() => Int, { nullable: true })
  constructionSquareMeters?: number;

  @Field(() => Int, { nullable: true })
  parkingSquareMeters?: number;

  @Field(() => Int, { nullable: true })
  stories?: number;

  @Field(() => String, { nullable: true })
  floor?: string;

  @Field(() => Int, { nullable: true })
  parkingSpots?: number;

  @Field(() => Int, { nullable: true })
  age?: number;

  @Field(() => Boolean, { nullable: true })
  furnished?: boolean;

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

  @Field(() => Boolean, { nullable: true })
  diningRoom?: boolean;

  @Field(() => Boolean, { nullable: true })
  kitchen?: boolean;

  @Field(() => Boolean, { nullable: true })
  gated?: boolean;

  @Field(() => Boolean, { nullable: true })
  alarm?: boolean;

  @Field(() => Boolean, { nullable: true })
  livingRoom?: boolean;

  @Field(() => Boolean, { nullable: true })
  tvRoom?: boolean;

  @Field(() => Boolean, { nullable: true })
  sewage?: boolean;

  @Field(() => Boolean, { nullable: true })
  septicTank?: boolean;

  @Field(() => Boolean, { nullable: true })
  serviceArea?: boolean;

  @Field(() => Boolean, { nullable: true })
  waterPump?: boolean;

  @Field(() => Boolean, { nullable: true })
  hotWater?: boolean;

  @Field(() => Boolean, { nullable: true })
  waterTank?: boolean;

  @Field(() => Boolean, { nullable: true })
  walled?: boolean;

  @Field(() => Boolean, { nullable: true })
  securityGuard?: boolean;

  @Field(() => GraphQLISODateTime)
  createdAt?: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt?: Date;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;
}
