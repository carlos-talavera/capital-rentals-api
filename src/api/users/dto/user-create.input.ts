import { Field, InputType } from '@nestjs/graphql';
import {
  IsEmail,
  IsLowercase,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { EntityCreateInput } from 'src/api/entities/dto';
import { UserCreateOneWithoutInvitesInput } from './';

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
