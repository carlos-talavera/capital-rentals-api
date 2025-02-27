import { BasePropertyCreateInput } from '@/api/properties/dto';
import { Field, InputType } from '@nestjs/graphql';
import { IsString, Matches } from 'class-validator';

@InputType()
export class PropertyCreateWithoutOwnerInput extends BasePropertyCreateInput {
  @IsString()
  @Matches(/^\+\d{8,15}$/)
  @Field(() => String)
  phone: string;
}
