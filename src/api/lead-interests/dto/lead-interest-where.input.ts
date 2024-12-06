import { Field, InputType } from '@nestjs/graphql';
import {
  Currency,
  EntityInterestStatus,
  TransactionType,
} from '@prisma/client';
import { IsOptional } from 'class-validator';
import { AgencyFindOneWithoutLeadInterestsInput } from 'src/api/agencies/dto';
import { EntityWhereInput } from 'src/api/entities/dto';
import { LeadInterestCityListRelationFilter } from 'src/api/lead-interest-cities/dto';
import { PropertyDetailWhereInput } from 'src/api/property-details/dto';
import { DateTimeFilter, NumberFilter } from 'src/shared/modules/filters/dto';

@InputType()
export class LeadInterestWhereInput {
  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter | number;

  @IsOptional()
  @Field(() => String, { nullable: true })
  uuid?: string;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  minBudget?: NumberFilter | number;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  maxBudget?: NumberFilter | number;

  @IsOptional()
  @Field(() => Currency, { nullable: true })
  budgetCurrency?: Currency;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  householdSize?: NumberFilter | number;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  moveInDate?: DateTimeFilter | Date;

  @IsOptional()
  @Field(() => TransactionType, { nullable: true })
  deal?: TransactionType;

  @IsOptional()
  @Field(() => EntityInterestStatus, { nullable: true })
  status?: EntityInterestStatus;

  @IsOptional()
  @Field(() => AgencyFindOneWithoutLeadInterestsInput, { nullable: true })
  agency?: AgencyFindOneWithoutLeadInterestsInput;

  @IsOptional()
  @Field(() => EntityWhereInput, { nullable: true })
  entity?: EntityWhereInput;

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
