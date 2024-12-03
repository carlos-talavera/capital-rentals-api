import { Field, InputType } from '@nestjs/graphql';
import { IsEmail, IsLowercase, MaxLength } from 'class-validator';

@InputType()
export class EntityInviteOneWithoutConnectionsInput {
  @IsEmail()
  @IsLowercase()
  @MaxLength(255)
  @Field(() => String)
  email: string;
}
