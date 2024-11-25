import { Field, InputType } from '@nestjs/graphql';
import { Currency, TransactionType } from '@prisma/client';
import { IsOptional } from 'class-validator';
import { LeadInterestCityListRelationFilter } from 'src/api/lead-interest-cities/dto';
import { PropertyDetailWhereInput } from 'src/api/property-details/dto';
import {
  DateTimeFilter,
  NumberFilter,
} from 'src/shared/modules/filters/common/dto';

@InputType()
export class LeadInterestWhereInput {
  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter;

  @IsOptional()
  @Field(() => String, { nullable: true })
  uuid?: string;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  minBudget?: NumberFilter;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  maxBudget?: NumberFilter;

  @IsOptional()
  @Field(() => Currency, { nullable: true })
  budgetCurrency?: Currency;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  householdSize?: NumberFilter;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  moveInDate?: DateTimeFilter;

  @IsOptional()
  @Field(() => TransactionType, { nullable: true })
  deal?: TransactionType;

  @IsOptional()
  @Field(() => LeadInterestCityListRelationFilter, { nullable: true })
  cities?: LeadInterestCityListRelationFilter;

  @IsOptional()
  @Field(() => PropertyDetailWhereInput, { nullable: true })
  interestDetails?: PropertyDetailWhereInput;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  createdAt?: Date;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  updatedAt?: Date;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  deletedAt?: Date;
}
