import { EntityCreateInput } from '@/api/entities/dto';
import { UserCreateOneWithoutInvitesInput } from '@/api/users/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import {
  IsAlphanumeric,
  IsEmail,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
  ValidateNested,
} from 'class-validator';

@InputType()
export class UserCreateInput {
  @IsString()
  @MinLength(1)
  @MaxLength(50)
  @Field(() => String)
  username: string;

  @IsEmail()
  @MaxLength(255)
  @Field(() => String)
  email: string;

  @IsString()
  @MinLength(8)
  @IsAlphanumeric()
  @Field(() => String)
  password: string;

  @ValidateNested()
  @Type(() => EntityCreateInput)
  @Field(() => EntityCreateInput)
  entity: EntityCreateInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => UserCreateOneWithoutInvitesInput)
  @Field(() => UserCreateOneWithoutInvitesInput, { nullable: true })
  invitedBy?: UserCreateOneWithoutInvitesInput;
}
