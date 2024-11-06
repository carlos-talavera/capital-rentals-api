import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { Currency } from '@prisma/client';
import { LeadInterestCity } from '.';

@ObjectType()
export class LeadInterest {
  @Field(() => Int)
  id?: number;

  @Field()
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

  @Field(() => [LeadInterestCity])
  cities?: LeadInterestCity[];

  @Field(() => GraphQLISODateTime)
  createdAt?: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt?: Date;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;
}
