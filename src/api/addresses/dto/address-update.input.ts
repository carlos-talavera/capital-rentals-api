import { Field, InputType } from '@nestjs/graphql';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  MaxLength,
} from 'class-validator';

@InputType()
export class AddressUpdateInput {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(70)
  @Field(() => String, { nullable: true })
  street?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  @Field(() => String, { nullable: true })
  streetNumber?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  @Field(() => String, { nullable: true })
  unitNumber?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  @Field(() => String, { nullable: true })
  neighborhood?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @Length(5, 5)
  @Field(() => String, { nullable: true })
  zipCode?: string;
}
