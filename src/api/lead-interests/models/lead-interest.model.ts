import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { Currency, TransactionType } from '@prisma/client';
import { Entity } from 'src/api/entities/models';
import { LeadInterestCity } from 'src/api/lead-interest-cities/models';
import { PropertyDetail } from 'src/api/property-details/models';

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

  @Field(() => Int)
  householdSize?: number;

  @Field(() => Date)
  moveInDate?: Date;

  @Field(() => TransactionType)
  deal?: TransactionType;

  @Field(() => [LeadInterestCity])
  cities?: LeadInterestCity[];

  @Field(() => PropertyDetail)
  interestDetails?: PropertyDetail;

  @Field(() => Entity)
  entity?: Entity;

  @Field(() => LeadInterest, { nullable: true })
  previousVersion?: LeadInterest;

  @Field(() => [LeadInterest], { nullable: true })
  nextVersion?: LeadInterest[];

  @Field(() => GraphQLISODateTime)
  createdAt?: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt?: Date;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;
}
