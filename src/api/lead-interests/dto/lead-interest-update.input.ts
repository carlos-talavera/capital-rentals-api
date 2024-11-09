import { Field, InputType, Int } from '@nestjs/graphql';
import { Currency } from '@prisma/client';
import { IsDateString, IsEnum, Min } from 'class-validator';
import { LeadInterestCityUpdateInput } from 'src/api/lead-interest-cities/dto';
import { PropertyDetailUpdateForLeadInput } from 'src/api/property-details/dto';

@InputType()
export class LeadInterestUpdateInput {
  @Min(100)
  @Field(() => Int)
  minBudget: number;

  @Min(100)
  @Field(() => Int)
  maxBudget: number;

  @IsEnum(Currency)
  @Field(() => Currency)
  budgetCurrency: Currency;

  @Min(1)
  @Field(() => Int)
  householdSize: number;

  @IsDateString()
  @Field(() => String)
  moveInDate: string;

  @Field(() => [LeadInterestCityUpdateInput])
  cities: LeadInterestCityUpdateInput[];

  @Field(() => PropertyDetailUpdateForLeadInput)
  interestDetails: PropertyDetailUpdateForLeadInput;
}
