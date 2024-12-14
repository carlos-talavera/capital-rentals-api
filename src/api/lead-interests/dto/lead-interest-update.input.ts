import { PropertyDetailUpdateForLeadInput } from '@/api/property-details/dto';
import { Field, InputType, Int } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import {
  IsDateString,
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
  @Min(1)
  @Field(() => Int, { nullable: true })
  householdSize?: number;

  @IsOptional()
  @IsDateString()
  @Field(() => String, { nullable: true })
  moveInDate?: string;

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
