import { PropertyDetailUpdateForLeadInput } from '@/api/property-details/dto';
import { Field, InputType, Int } from '@nestjs/graphql';
import { Currency, PropertyUse, TransactionType } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsDateString,
  IsEnum,
  IsOptional,
  IsUUID,
  Min,
  ValidateNested,
} from 'class-validator';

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
  @IsEnum(Currency)
  @Field(() => Currency, { nullable: true })
  budgetCurrency?: Currency;

  @IsEnum(TransactionType)
  @Field(() => TransactionType)
  deal: TransactionType;

  @IsOptional()
  @IsDateString()
  @Field(() => String, { nullable: true })
  moveInDate?: string;

  @IsOptional()
  @IsEnum(PropertyUse, { each: true })
  @Field(() => [PropertyUse], { nullable: true })
  propertyUses?: PropertyUse[];

  @IsOptional()
  @IsUUID(null, { each: true })
  @Field(() => [String])
  citiesToAdd?: string[];

  @IsOptional()
  @Min(1, { each: true })
  @Field(() => [Int])
  citiesToRemove?: number[];

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyDetailUpdateForLeadInput)
  @Field(() => PropertyDetailUpdateForLeadInput, { nullable: true })
  interestDetails?: PropertyDetailUpdateForLeadInput;
}
