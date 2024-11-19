import { Field, InputType } from '@nestjs/graphql';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
} from 'class-validator';
import * as GraphQLUpload from 'graphql-upload/GraphQLUpload.js';
import { PropertyDetailUpdateForPropertyOwnerInput } from 'src/api/property-details/dto';

@InputType()
export class PropertyUpdateInput {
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
  @Field(() => [GraphQLUpload], { nullable: true })
  mediaToAdd?: GraphQLUpload[];

  @IsOptional()
  @IsUUID(null, { each: true })
  @Field(() => [String], { nullable: true })
  mediaToRemove?: string[];

  @IsOptional()
  @Field(() => PropertyDetailUpdateForPropertyOwnerInput, { nullable: true })
  details?: PropertyDetailUpdateForPropertyOwnerInput;
}
