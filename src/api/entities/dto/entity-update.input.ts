import { Field, InputType } from '@nestjs/graphql';
import {
  IsEmail,
  IsLowercase,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  MaxLength,
} from 'class-validator';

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
  @IsNotEmpty()
  @Length(8)
  @Field(() => String, { nullable: true })
  phone?: string;
}
