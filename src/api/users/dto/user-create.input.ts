import { Field, InputType } from '@nestjs/graphql';
import {
  IsEmail,
  IsLowercase,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { UserCreateNestedOneWithoutInvitesInput } from './';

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

  @IsOptional()
  @Field(() => UserCreateNestedOneWithoutInvitesInput, { nullable: true })
  invitedBy?: UserCreateNestedOneWithoutInvitesInput;
}
