import { Field, InputType } from '@nestjs/graphql';
import {
  IsEmail,
  IsLowercase,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

@InputType()
export class UserCreateInput {
  @IsString()
  @MinLength(1)
  @MaxLength(50)
  @Field(() => String)
  username: string;

  @IsEmail()
  @IsLowercase()
  @MaxLength(255)
  @Field(() => String)
  email: string;
}
