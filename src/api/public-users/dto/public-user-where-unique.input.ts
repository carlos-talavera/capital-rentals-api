import { OneOf } from '@/shared/decorators';
import { Field, InputType } from '@nestjs/graphql';
import { IsEmail, IsUUID } from 'class-validator';

@InputType()
@OneOf(['uuid', 'email'])
export class PublicUserWhereUniqueInput {
  @IsUUID()
  @Field(() => String, { nullable: true })
  uuid?: string;

  @IsEmail()
  @Field(() => String, { nullable: true })
  email?: string;
}
