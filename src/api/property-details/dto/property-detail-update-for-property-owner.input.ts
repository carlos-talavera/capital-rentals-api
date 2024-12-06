import { Field, InputType, Int } from '@nestjs/graphql';
import { PropertyFurnishing } from '@prisma/client';
import {
  IsBoolean,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  MaxLength,
  Min,
} from 'class-validator';

@InputType()
export class PropertyDetailUpdateForPropertyOwnerInput {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(70)
  @Field(() => String, { nullable: true })
  address?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @Field(() => String, { nullable: true })
  description?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @Length(2, 50)
  @Field(() => String)
  neighborhood?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @Length(5, 5)
  @Field(() => String)
  zipCode?: string;

  @IsOptional()
  @Min(1)
  @Field(() => Int)
  bedrooms?: number;

  @IsOptional()
  @Min(1)
  @Field(() => Int)
  bathrooms?: number;

  @IsOptional()
  @Min(1)
  @Field(() => Int)
  squareMeters?: number;

  @IsOptional()
  @Min(1)
  @Field(() => Int)
  stories?: number;

  @IsOptional()
  @Min(0)
  @Field(() => Int)
  parkingSpots?: number;

  @IsOptional()
  @Min(0)
  @Field(() => Int)
  age?: number;

  @IsOptional()
  @IsEnum(PropertyFurnishing)
  @Field(() => PropertyFurnishing)
  furnishing?: PropertyFurnishing;

  @IsOptional()
  @IsBoolean()
  @Field(() => Boolean)
  petFriendly?: boolean;

  @IsOptional()
  @IsBoolean()
  @Field(() => Boolean)
  airConditioning?: boolean;

  @IsOptional()
  @IsBoolean()
  @Field(() => Boolean)
  backyard?: boolean;

  @IsOptional()
  @IsBoolean()
  @Field(() => Boolean)
  frontYard?: boolean;

  @IsOptional()
  @IsBoolean()
  @Field(() => Boolean)
  garage?: boolean;

  @IsOptional()
  @IsBoolean()
  @Field(() => Boolean)
  terrace?: boolean;

  @IsOptional()
  @IsBoolean()
  @Field(() => Boolean)
  pool?: boolean;
}
