import { AddressCreateInput } from '@/api/addresses/dto';
import { ResidentialPropertyDetailCreateForLeadInput } from '@/api/residential-property-details/dto';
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
export class PropertyDetailCreateForLeadInput {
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
  @ValidateNested()
  @Type(() => AddressCreateInput)
  @Field(() => AddressCreateInput, { nullable: true })
  address?: AddressCreateInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => ResidentialPropertyDetailCreateForLeadInput)
  @Field(() => ResidentialPropertyDetailCreateForLeadInput, { nullable: true })
  residentialDetails?: ResidentialPropertyDetailCreateForLeadInput;
}
