import { CityCreateOneWithoutAddressesInput } from '@/api/cities/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  MaxLength,
  ValidateNested,
} from 'class-validator';

@InputType()
export class PartialAddressCreateInput {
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

  @IsOptional()
  @ValidateNested()
  @Type(() => CityCreateOneWithoutAddressesInput)
  @Field(() => CityCreateOneWithoutAddressesInput, { nullable: true })
  city?: CityCreateOneWithoutAddressesInput;
}
