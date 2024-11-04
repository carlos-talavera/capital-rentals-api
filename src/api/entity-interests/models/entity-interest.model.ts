import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { Currency } from 'src/shared/types';
import { EntityInterestCity } from './';

@ObjectType()
export class EntityInterest {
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

  @Field(() => [EntityInterestCity])
  cities?: EntityInterestCity[];

  @Field(() => GraphQLISODateTime)
  createdAt?: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt?: Date;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;
}
