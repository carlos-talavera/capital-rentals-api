import { AddressUpdateForEntitiesInput } from '@/api/addresses/dto';
import { IsFile } from '@/shared/decorators';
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
import { FileUpload, GraphQLUpload } from 'graphql-upload-ts';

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
  @IsFile(['jpg', 'png', 'jpeg', 'webp', 'avif'], 5)
  @Field(() => GraphQLUpload, { nullable: true })
  avatar?: FileUpload;

  @IsOptional()
  @ValidateNested()
  @Type(() => AddressUpdateForEntitiesInput)
  @Field(() => AddressUpdateForEntitiesInput, { nullable: true })
  address?: AddressUpdateForEntitiesInput;
}
