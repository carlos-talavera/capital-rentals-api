import { Field, InputType, Int } from '@nestjs/graphql';
import { PropertyFurnishing, PropertyType } from '@prisma/client';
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
export class PropertyDetailCreateForPropertyOwnerInput {
  @IsOptional()
  @IsEnum(PropertyType)
  @Field(() => PropertyType, { nullable: true })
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
  @IsNotEmpty()
  @MaxLength(50)
  @Field(() => String)
  neighborhood: string;

  @IsString()
  @IsNotEmpty()
  @Length(5, 5)
  @Field(() => String)
  zipCode: string;

  @IsOptional()
  @Min(1)
  @Field(() => Int, { nullable: true })
  bedrooms: number;

  @IsOptional()
  @Min(1)
  @Field(() => Int, { nullable: true })
  bathrooms: number;

  @Min(1)
  @Field(() => Int)
  squareMeters: number;

  @IsOptional()
  @Min(1)
  @Field(() => Int, { nullable: true })
  stories: number;

  @IsOptional()
  @Min(0)
  @Field(() => Int, { nullable: true })
  parkingSpots: number;

  @IsOptional()
  @Min(0)
  @Field(() => Int)
  age: number;

  @IsOptional()
  @IsEnum(PropertyFurnishing)
  @Field(() => PropertyFurnishing, { nullable: true })
  furnishing: PropertyFurnishing;

  @IsOptional()
  @IsBoolean()
  @Field(() => Boolean, { nullable: true })
  petFriendly: boolean;

  @IsOptional()
  @IsBoolean()
  @Field(() => Boolean, { nullable: true })
  airConditioning: boolean;

  @IsOptional()
  @IsBoolean()
  @Field(() => Boolean, { nullable: true })
  backyard: boolean;

  @IsOptional()
  @IsBoolean()
  @Field(() => Boolean, { nullable: true })
  frontYard: boolean;

  @IsOptional()
  @IsBoolean()
  @Field(() => Boolean, { nullable: true })
  garage: boolean;

  @IsOptional()
  @IsBoolean()
  @Field(() => Boolean, { nullable: true })
  terrace: boolean;

  @IsOptional()
  @IsBoolean()
  @Field(() => Boolean, { nullable: true })
  pool: boolean;
}
