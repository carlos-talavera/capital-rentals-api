import { BasePropertyCreateInput } from '@/api/properties/dto';
import { Field, InputType } from '@nestjs/graphql';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';

@InputType()
export class PropertyListInput extends BasePropertyCreateInput {
  @IsString()
  @Matches(/^\+\d{8,15}$/)
  @Field(() => String)
  phone: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  @Field(() => String, { nullable: true })
  sourceUrl?: string;
}
