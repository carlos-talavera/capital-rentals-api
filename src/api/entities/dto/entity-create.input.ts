import { AddressCreateInput } from '@/api/addresses/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import {
  IsEmail,
  IsLowercase,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import * as GraphQLUpload from 'graphql-upload/GraphQLUpload.js';

@InputType()
export class EntityCreateInput {
  @IsString()
  @IsNotEmpty()
  @Length(1, 30)
  @Field(() => String)
  firstName: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 30)
  @Field(() => String)
  lastName: string;

  @IsEmail()
  @IsLowercase()
  @MaxLength(255)
  @Field(() => String)
  email: string;

  @IsString()
  @IsNotEmpty()
  @Length(8)
  @Field(() => String)
  phone: string;

  @IsString()
  @IsNotEmpty()
  @Length(9, 20)
  @Field(() => String)
  identityNumber: string;

  @IsOptional()
  @Field(() => GraphQLUpload, { nullable: true })
  avatar?: GraphQLUpload;

  @ValidateNested()
  @Type(() => AddressCreateInput)
  @Field(() => AddressCreateInput)
  address: AddressCreateInput;
}
