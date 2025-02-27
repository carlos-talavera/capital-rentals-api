import { PropertyDetailUpdateForPropertyOwnerInput } from '@/api/property-details/dto';
import { PropertyOwnerCreateInput } from '@/api/property-owners/dto';
import { TransactionUpdateInput } from '@/api/transactions/dto';
import { Field, InputType } from '@nestjs/graphql';
import { PropertyUse } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import * as GraphQLUpload from 'graphql-upload/GraphQLUpload.js';

@InputType()
export class PropertyUpdateInput {
  @IsOptional()
  @IsEnum(PropertyUse, { each: true })
  @Field(() => [PropertyUse], { nullable: true })
  uses?: PropertyUse[];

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

  @IsOptional()
  @Field(() => [GraphQLUpload], { nullable: true })
  mediaToAdd?: GraphQLUpload[];

  @IsOptional()
  @IsUUID(null, { each: true })
  @Field(() => [String], { nullable: true })
  mediaToRemove?: string[];

  @IsOptional()
  @IsString({ each: true })
  @IsNotEmpty({ each: true })
  @Field(() => [String], { nullable: true })
  foliosToAdd?: string[];

  @IsOptional()
  @IsUUID(null, { each: true })
  @Field(() => [String], { nullable: true })
  foliosToRemove?: string[];

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyOwnerCreateInput)
  @Field(() => PropertyOwnerCreateInput, { nullable: true })
  owner?: PropertyOwnerCreateInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => TransactionUpdateInput)
  @Field(() => TransactionUpdateInput, { nullable: true })
  transaction?: TransactionUpdateInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyDetailUpdateForPropertyOwnerInput)
  @Field(() => PropertyDetailUpdateForPropertyOwnerInput, { nullable: true })
  details?: PropertyDetailUpdateForPropertyOwnerInput;
}
