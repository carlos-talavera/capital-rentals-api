import { Field, InputType, Int } from '@nestjs/graphql';
import { Currency, TransactionType } from '@prisma/client';
import { IsDateString, IsEnum, IsUUID, Min } from 'class-validator';
import { PropertyDetailCreateForLeadInput } from 'src/api/property-details/dto';

@InputType()
export class LeadInterestCreateNestedManyWithoutLeadInput {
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

  @IsEnum(TransactionType)
  @Field(() => TransactionType)
  deal: TransactionType;

  @IsUUID(null, { each: true })
  @Field(() => [String])
  cities: string[];

  @Field(() => PropertyDetailCreateForLeadInput)
  interestDetails: PropertyDetailCreateForLeadInput;
}
