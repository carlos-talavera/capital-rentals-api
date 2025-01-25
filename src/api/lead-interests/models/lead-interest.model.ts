import { Entity } from '@/api/entities/models';
import { LeadInterestCity } from '@/api/lead-interest-cities/models';
import { PropertyDetail } from '@/api/property-details/models';
import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import {
  Currency,
  EntityInterestStatus,
  PropertyUse,
  TransactionType,
} from '@prisma/client';

@ObjectType()
export class LeadInterest {
  @Field(() => Int)
  id?: number;

  @Field(() => String)
  uuid?: string;

  @Field(() => Int)
  minBudget?: number;

  @Field(() => Int)
  maxBudget?: number;

  @Field(() => Currency)
  budgetCurrency?: Currency;

  @Field(() => Date)
  moveInDate?: Date;

  @Field(() => TransactionType)
  deal?: TransactionType;

  @Field(() => EntityInterestStatus)
  status?: EntityInterestStatus;

  @Field(() => [PropertyUse])
  propertyUses?: PropertyUse[];

  @Field(() => [LeadInterestCity])
  cities?: LeadInterestCity[];

  @Field(() => PropertyDetail)
  interestDetails?: PropertyDetail;

  @Field(() => Entity)
  entity?: Entity;

  @Field(() => GraphQLISODateTime)
  createdAt?: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt?: Date;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;
}
