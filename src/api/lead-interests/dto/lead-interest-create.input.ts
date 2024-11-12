import { Field, InputType, Int } from '@nestjs/graphql';
import { Currency } from '@prisma/client';
import { IsDateString, IsEnum, Min } from 'class-validator';
import { PropertyDetailCreateForLeadInput } from 'src/api/property-details/dto';

@InputType()
export class LeadInterestCreateInput {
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

  @Field(() => [Int])
  cities: number[];

  @Field(() => PropertyDetailCreateForLeadInput)
  interestDetails: PropertyDetailCreateForLeadInput;
}
