import { Field, InputType, Int } from '@nestjs/graphql';
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';
import * as GraphQLUpload from 'graphql-upload/GraphQLUpload.js';
import { PropertyDetailCreateForPropertyOwnerInput } from 'src/api/property-details/dto';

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
  @IsNumber()
  @Min(100)
  @Field(() => Int, { nullable: true })
  price?: number;

  @IsOptional()
  @Field(() => [GraphQLUpload], { nullable: true })
  media?: GraphQLUpload[];

  @IsOptional()
  @Field(() => PropertyDetailCreateForPropertyOwnerInput, { nullable: true })
  details?: PropertyDetailCreateForPropertyOwnerInput;
}
