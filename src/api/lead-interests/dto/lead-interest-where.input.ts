import { EntityWhereInput } from '@/api/entities/dto';
import { LeadInterestCityListRelationFilter } from '@/api/lead-interest-cities/dto';
import { PropertyUseNullableListFilter } from '@/api/properties/dto';
import { PropertyDetailWhereInput } from '@/api/property-details/dto';
import {
  DateTimeFilter,
  NumberFilter,
  StringFilter,
  StringFilterOrStringScalar,
} from '@/shared/modules';
import { Field, InputType } from '@nestjs/graphql';
import {
  Currency,
  EntityInterestStatus,
  TransactionType,
} from '@prisma/client';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class LeadInterestWhereInput {
  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter | number;

  @IsOptional()
  @Field(() => StringFilterOrStringScalar, { nullable: true })
  uuid?: StringFilter | string;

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
  @Field(() => DateTimeFilter, { nullable: true })
  moveInDate?: DateTimeFilter | Date;

  @IsOptional()
  @Field(() => TransactionType, { nullable: true })
  deal?: TransactionType;

  @IsOptional()
  @Field(() => EntityInterestStatus, { nullable: true })
  status?: EntityInterestStatus;

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyUseNullableListFilter)
  @Field(() => PropertyUseNullableListFilter, { nullable: true })
  propertyUses?: PropertyUseNullableListFilter;

  @IsOptional()
  @ValidateNested()
  @Type(() => EntityWhereInput)
  @Field(() => EntityWhereInput, { nullable: true })
  entity?: EntityWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => LeadInterestCityListRelationFilter)
  @Field(() => LeadInterestCityListRelationFilter, { nullable: true })
  cities?: LeadInterestCityListRelationFilter;

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyDetailWhereInput)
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
