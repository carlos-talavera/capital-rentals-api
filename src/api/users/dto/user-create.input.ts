import { EntityCreateInput } from '@/api/entities/dto';
import { UserCreateOneWithoutInvitesInput } from '@/api/users/dto';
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
