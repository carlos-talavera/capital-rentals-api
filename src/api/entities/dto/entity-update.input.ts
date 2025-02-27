import { AddressUpdateForEntitiesInput } from '@/api/addresses/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import {
  IsEmail,
  IsLowercase,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  Matches,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import * as GraphQLUpload from 'graphql-upload/GraphQLUpload.js';

@InputType()
export class EntityUpdateInput {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @Length(1, 30)
  @Field(() => String, { nullable: true })
  firstName?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @Length(1, 30)
  @Field(() => String, { nullable: true })
  lastName?: string;

  @IsOptional()
  @IsEmail()
  @IsLowercase()
  @MaxLength(255)
  @Field(() => String, { nullable: true })
  email?: string;

  @IsOptional()
  @IsString()
  @Matches(/^\+\d{8,15}$/)
  @Field(() => String, { nullable: true })
  phone?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @Length(9, 20)
  @Field(() => String, { nullable: true })
  identityNumber?: string;

  @IsOptional()
  @Field(() => GraphQLUpload, { nullable: true })
  avatar?: GraphQLUpload;

  @IsOptional()
  @ValidateNested()
  @Type(() => AddressUpdateForEntitiesInput)
  @Field(() => AddressUpdateForEntitiesInput, { nullable: true })
  address?: AddressUpdateForEntitiesInput;
}
