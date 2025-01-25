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
export class PropertyDetailUpdateForLeadInput {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @Field(() => String, { nullable: true })
  description?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Field(() => Int)
  lotSquareMeters?: number;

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
