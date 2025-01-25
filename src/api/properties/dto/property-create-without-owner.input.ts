import { PropertyDetailCreateForPropertyOwnerInput } from '@/api/property-details/dto';
import { Field, InputType } from '@nestjs/graphql';
import { PropertyUse } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import * as GraphQLUpload from 'graphql-upload/GraphQLUpload.js';

@InputType()
export class PropertyCreateWithoutOwnerInput {
  @IsEnum(PropertyUse, { each: true })
  @Field(() => [PropertyUse])
  uses: PropertyUse[];

  @IsOptional()
  @Field(() => GraphQLUpload, { nullable: true })
  cadastralPlan?: GraphQLUpload;

  @IsOptional()
  @IsNotEmpty()
  @MaxLength(30)
  @Field(() => String, { nullable: true })
  cadastralNumber?: string;

  @IsOptional()
  @IsNotEmpty()
  @MaxLength(50)
  @Field(() => String, { nullable: true })
  parcelNumber?: string;

  @IsOptional()
  @Field(() => Boolean, { nullable: true })
  mortgageLien?: boolean;

  @IsOptional()
  @IsNotEmpty()
  @MaxLength(50)
  @Field(() => String, { nullable: true })
  lienHolder?: string;

  @Field(() => [GraphQLUpload])
  media: GraphQLUpload[];

  @IsOptional()
  @IsString({ each: true })
  @IsNotEmpty({ each: true })
  @Field(() => [String], { nullable: true })
  folios?: string[];

  @ValidateNested()
  @Type(() => PropertyDetailCreateForPropertyOwnerInput)
  @Field(() => PropertyDetailCreateForPropertyOwnerInput)
  details: PropertyDetailCreateForPropertyOwnerInput;
}
