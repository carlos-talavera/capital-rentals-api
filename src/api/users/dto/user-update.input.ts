import { EntityUpdateInput } from '@/api/entities/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import {
  IsEmail,
  IsLowercase,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
  ValidateNested,
} from 'class-validator';

@InputType()
export class UserUpdateInput {
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(50)
  @Field(() => String, { nullable: true })
  username?: string;

  @IsOptional()
  @IsEmail()
  @IsLowercase()
  @MaxLength(255)
  @Field(() => String, { nullable: true })
  email?: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => EntityUpdateInput)
  @Field(() => EntityUpdateInput, { nullable: true })
  entity?: EntityUpdateInput;
}
