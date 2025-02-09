import { ResidentialPropertyDetailCreateForLeadInput } from '@/api/residential-property-details/dto';
import { Field, InputType, Int } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, Min, ValidateNested } from 'class-validator';

@InputType()
export class PropertyDetailCreateForLeadInput {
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
  @Type(() => ResidentialPropertyDetailCreateForLeadInput)
  @Field(() => ResidentialPropertyDetailCreateForLeadInput, { nullable: true })
  residentialDetails?: ResidentialPropertyDetailCreateForLeadInput;
}
