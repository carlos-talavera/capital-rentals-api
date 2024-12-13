import { EntityCreateInput } from '@/api/entities/dto';
import { UserCreateOneWithoutInvitesInput } from '@/api/users/dto';
import { Field, InputType } from '@nestjs/graphql';
import {
  IsEmail,
  IsLowercase,
  IsOptional,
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

  @Field(() => EntityCreateInput)
  entity: EntityCreateInput;

  @IsOptional()
  @Field(() => UserCreateOneWithoutInvitesInput, { nullable: true })
  invitedBy?: UserCreateOneWithoutInvitesInput;
}
