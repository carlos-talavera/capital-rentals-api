import { Field, InputType, Int } from '@nestjs/graphql';
import { IsDateString, IsOptional, Min } from 'class-validator';
import { PropertyDetailUpdateForLeadInput } from 'src/api/property-details/dto';

@InputType()
export class LeadInterestUpdateInput {
  @IsOptional()
  @Min(100)
  @Field(() => Int, { nullable: true })
  minBudget?: number;

  @IsOptional()
  @Min(100)
  @Field(() => Int, { nullable: true })
  maxBudget?: number;

  @IsOptional()
  @Min(1)
  @Field(() => Int, { nullable: true })
  householdSize?: number;

  @IsOptional()
  @IsDateString()
  @Field(() => String, { nullable: true })
  moveInDate?: string;

  @IsOptional()
  @Field(() => [Int], { nullable: true })
  cities?: number[];

  @IsOptional()
  @Field(() => PropertyDetailUpdateForLeadInput, { nullable: true })
  interestDetails?: PropertyDetailUpdateForLeadInput;
}
