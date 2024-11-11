import { Field, InputType, Int } from '@nestjs/graphql';
import { IsDateString, IsOptional, Min } from 'class-validator';
import { LeadInterestCityUpdateInput } from 'src/api/lead-interest-cities/dto';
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
  @Field(() => [LeadInterestCityUpdateInput], { nullable: true })
  cities?: LeadInterestCityUpdateInput[];

  @Field(() => PropertyDetailUpdateForLeadInput)
  interestDetails: PropertyDetailUpdateForLeadInput;
}
