import { Field, InputType } from '@nestjs/graphql';
import {
  IsEmail,
  IsLowercase,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { EntityUpdateInput } from 'src/api/entities/dto';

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
  @Field(() => EntityUpdateInput, { nullable: true })
  entity?: EntityUpdateInput;
}
