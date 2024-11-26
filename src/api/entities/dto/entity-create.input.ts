import { Field, InputType } from '@nestjs/graphql';
import {
  IsEmail,
  IsLowercase,
  IsNotEmpty,
  IsString,
  Length,
  MaxLength,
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

  @Field(() => GraphQLUpload)
  avatar: GraphQLUpload;
}
