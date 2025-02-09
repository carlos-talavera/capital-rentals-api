import { AddressCreateInput } from '@/api/addresses/dto';
import { ResidentialPropertyDetailCreateForPropertyOwnerInput } from '@/api/residential-property-details/dto';
import { Field, InputType, Int } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';

@InputType()
export class PropertyDetailCreateForPropertyOwnerInput {
  @IsString()
  @IsNotEmpty()
  @Field(() => String)
  description: string;

  @IsInt()
  @Min(1)
  @Field(() => Int)
  lotSquareMeters: number;

  @IsInt()
  @Min(1)
  @Field(() => Int)
  constructionSquareMeters: number;

  @IsInt()
  @Min(0)
  @Field(() => Int)
  parkingSquareMeters: number;

  @ValidateNested()
  @Type(() => AddressCreateInput)
  @Field(() => AddressCreateInput)
  address: AddressCreateInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => ResidentialPropertyDetailCreateForPropertyOwnerInput)
  @Field(() => ResidentialPropertyDetailCreateForPropertyOwnerInput, {
    nullable: true,
  })
  residentialDetails?: ResidentialPropertyDetailCreateForPropertyOwnerInput;
}
