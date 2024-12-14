import { LeadInterestCityOrderByInput } from '@/api/lead-interest-cities/dto';
import { PropertyDetailOrderByInput } from '@/api/property-details/dto';
import { OrderByArg } from '@/shared/utils';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class LeadInterestOrderByInput {
  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  id?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  uuid?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  minBudget?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  maxBudget?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  budgetCurrency?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  householdSize?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  moveInDate?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  deal?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  status?: OrderByArg;

  @IsOptional()
  @ValidateNested()
  @Type(() => LeadInterestCityOrderByInput)
  @Field(() => LeadInterestCityOrderByInput, { nullable: true })
  cities?: LeadInterestCityOrderByInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyDetailOrderByInput)
  @Field(() => PropertyDetailOrderByInput, { nullable: true })
  interestDetails?: PropertyDetailOrderByInput;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  createdAt?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  updatedAt?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  deletedAt?: OrderByArg;
}
