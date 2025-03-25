import { AddressCreateInput } from '@/api/addresses/dto';
import { IsFile } from '@/shared/decorators';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  Matches,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { FileUpload, GraphQLUpload } from 'graphql-upload-ts';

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
  @MaxLength(255)
  @Field(() => String)
  email: string;

  @IsString()
  @Matches(/^\+\d{8,15}$/)
  @Field(() => String)
  phone: string;

  @IsString()
  @IsNotEmpty()
  @Length(9, 20)
  @Field(() => String)
  identityNumber: string;

  @IsOptional()
  @IsFile(['jpg', 'png', 'jpeg', 'webp', 'avif'], 5)
  @Field(() => GraphQLUpload, { nullable: true })
  avatar?: FileUpload;

  @ValidateNested()
  @Type(() => AddressCreateInput)
  @Field(() => AddressCreateInput)
  address: AddressCreateInput;
}
