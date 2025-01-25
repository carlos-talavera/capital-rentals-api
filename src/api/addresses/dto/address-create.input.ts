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
export class AddressCreateInput {
  @IsString()
  @IsNotEmpty()
  @MaxLength(70)
  @Field(() => String)
  street: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  @Field(() => String)
  streetNumber: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  @Field(() => String, { nullable: true })
  unitNumber?: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  @Field(() => String)
  neighborhood: string;

  @IsString()
  @IsNotEmpty()
  @Length(5, 5)
  @Field(() => String)
  zipCode: string;

  @ValidateNested()
  @Type(() => CityCreateOneWithoutAddressesInput)
  @Field(() => CityCreateOneWithoutAddressesInput)
  city: CityCreateOneWithoutAddressesInput;
}
