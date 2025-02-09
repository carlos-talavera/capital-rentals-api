import { AddressUpdateInput } from '@/api/addresses/dto';
import { ResidentialPropertyDetailUpdateForLeadInput } from '@/api/residential-property-details/dto';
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
export class PropertyDetailUpdateForPropertyOwnerInput {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @Field(() => String, { nullable: true })
  description?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Field(() => Int, { nullable: true })
  lotSquareMeters?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Field(() => Int, { nullable: true })
  constructionSquareMeters?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Field(() => Int, { nullable: true })
  parkingSquareMeters?: number;

  @IsOptional()
  @ValidateNested()
  @Type(() => AddressUpdateInput)
  @Field(() => AddressUpdateInput, { nullable: true })
  address?: AddressUpdateInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => ResidentialPropertyDetailUpdateForLeadInput)
  @Field(() => ResidentialPropertyDetailUpdateForLeadInput, { nullable: true })
  residentialDetails?: ResidentialPropertyDetailUpdateForLeadInput;
}
