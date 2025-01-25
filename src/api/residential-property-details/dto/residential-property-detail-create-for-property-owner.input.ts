import { Field, InputType, Int } from '@nestjs/graphql';
import { ResidentialPropertyType } from '@prisma/client';
import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

@InputType()
export class ResidentialPropertyDetailCreateForPropertyOwnerInput {
  @IsEnum(ResidentialPropertyType)
  @Field(() => ResidentialPropertyType)
  type: ResidentialPropertyType;

  @IsInt()
  @Min(1)
  @Field(() => Int)
  bedrooms: number;

  @IsInt()
  @Min(1)
  @Field(() => Int)
  bathrooms: number;

  @IsInt()
  @Min(0)
  @Field(() => Int, { nullable: true })
  closets: number;

  @IsInt()
  @Min(1)
  @Field(() => Int)
  constructionSquareMeters: number;

  @IsInt()
  @Min(0)
  @Field(() => Int)
  parkingSquareMeters: number;

  @IsInt()
  @Min(1)
  @Field(() => Int)
  stories: number;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  @Field(() => String, { nullable: true })
  floor?: string;

  @IsInt()
  @Min(0)
  @Field(() => Int)
  parkingSpots: number;

  @IsInt()
  @Min(0)
  @Field(() => Int)
  age: number;

  @IsBoolean()
  @Field(() => Boolean)
  furnished: boolean;

  @IsBoolean()
  @Field(() => Boolean)
  petFriendly: boolean;

  @IsBoolean()
  @Field(() => Boolean)
  airConditioning: boolean;

  @IsBoolean()
  @Field(() => Boolean)
  backyard: boolean;

  @IsBoolean()
  @Field(() => Boolean)
  frontYard: boolean;

  @IsBoolean()
  @Field(() => Boolean)
  garage: boolean;

  @IsBoolean()
  @Field(() => Boolean)
  terrace: boolean;

  @IsBoolean()
  @Field(() => Boolean)
  pool: boolean;

  @IsBoolean()
  @Field(() => Boolean)
  diningRoom: boolean;

  @IsBoolean()
  @Field(() => Boolean)
  kitchen: boolean;

  @IsBoolean()
  @Field(() => Boolean)
  gated: boolean;

  @IsBoolean()
  @Field(() => Boolean)
  alarm: boolean;

  @IsBoolean()
  @Field(() => Boolean)
  livingRoom: boolean;

  @IsBoolean()
  @Field(() => Boolean)
  tvRoom: boolean;

  @IsBoolean()
  @Field(() => Boolean)
  sewage: boolean;

  @IsBoolean()
  @Field(() => Boolean)
  septicTank: boolean;

  @IsBoolean()
  @Field(() => Boolean)
  serviceArea: boolean;

  @IsBoolean()
  @Field(() => Boolean)
  waterPump: boolean;

  @IsBoolean()
  @Field(() => Boolean)
  hotWater: boolean;

  @IsBoolean()
  @Field(() => Boolean)
  waterTank: boolean;

  @IsBoolean()
  @Field(() => Boolean)
  walled: boolean;

  @IsBoolean()
  @Field(() => Boolean)
  securityGuard: boolean;
}
