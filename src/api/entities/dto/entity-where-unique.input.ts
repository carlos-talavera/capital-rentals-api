import { Field, InputType } from '@nestjs/graphql';
import { IsEmail, IsUUID } from 'class-validator';

@InputType()
export class EntityWhereUniqueInput {
  @IsUUID()
  @Field(() => String)
  uuid: string;
}

@InputType()
export class EntityWhereUniqueEmailInput {
  @IsEmail()
  @Field(() => String)
  email: string;
}
