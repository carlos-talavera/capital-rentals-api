import { PropertyDetailCreateForLeadInput } from '@/api/property-details/dto';
import { Field, InputType, Int } from '@nestjs/graphql';
import { Currency, PropertyUse, TransactionType } from '@prisma/client';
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

  @IsDateString()
  @Field(() => String)
  moveInDate: string;

  @IsEnum(TransactionType)
  @Field(() => TransactionType)
  deal: TransactionType;

  @IsEnum(PropertyUse, { each: true })
  @Field(() => [PropertyUse], { nullable: true })
  propertyUses: PropertyUse[];

  @IsUUID(null, { each: true })
  @Field(() => [String])
  cities: string[];

  @ValidateNested()
  @Type(() => PropertyDetailCreateForLeadInput)
  @Field(() => PropertyDetailCreateForLeadInput)
  interestDetails: PropertyDetailCreateForLeadInput;
}
