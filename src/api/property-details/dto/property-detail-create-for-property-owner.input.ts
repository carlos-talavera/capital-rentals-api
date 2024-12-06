import { Field, InputType, Int } from '@nestjs/graphql';
import { PropertyFurnishing, PropertyType } from '@prisma/client';
import {
  IsBoolean,
  IsEnum,
  IsNotEmpty,
  IsString,
  Length,
  MaxLength,
  Min,
} from 'class-validator';

@InputType()
export class PropertyDetailCreateForPropertyOwnerInput {
  @IsEnum(PropertyType)
  @Field(() => PropertyType)
  type: PropertyType;

  @IsString()
  @IsNotEmpty()
  @MaxLength(70)
  @Field(() => String)
  address: string;

  @IsString()
  @IsNotEmpty()
  @Field(() => String)
  description: string;

  @IsString()
  @Length(2, 50)
  @Field(() => String)
  neighborhood: string;

  @IsString()
  @IsNotEmpty()
  @Length(5, 5)
  @Field(() => String)
  zipCode: string;

  @Min(1)
  @Field(() => Int)
  bedrooms: number;

  @Min(1)
  @Field(() => Int)
  bathrooms: number;

  @Min(1)
  @Field(() => Int)
  squareMeters: number;

  @Min(1)
  @Field(() => Int)
  stories: number;

  @Min(0)
  @Field(() => Int)
  parkingSpots: number;

  @Min(0)
  @Field(() => Int)
  age: number;

  @IsEnum(PropertyFurnishing)
  @Field(() => PropertyFurnishing)
  furnishing: PropertyFurnishing;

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
}
