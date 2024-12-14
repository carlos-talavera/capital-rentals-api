import { PropertyDetailCreateForLeadInput } from '@/api/property-details/dto';
import { Field, InputType, Int } from '@nestjs/graphql';
import { Currency, TransactionType } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsDateString,
  IsEnum,
  IsUUID,
  Min,
  ValidateNested,
} from 'class-validator';

@InputType()
export class LeadInterestCreateWithoutLeadInput {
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

  @ValidateNested()
  @Type(() => PropertyDetailCreateForLeadInput)
  @Field(() => PropertyDetailCreateForLeadInput)
  interestDetails: PropertyDetailCreateForLeadInput;
}
