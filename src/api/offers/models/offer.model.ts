import { Entity } from '@/api/entities/models';
import { Transaction } from '@/api/transactions/models';
import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { Currency, OfferStatus } from '@prisma/client';

@ObjectType()
export class Offer {
  @Field(() => Int)
  id?: number;

  @Field(() => String)
  uuid?: string;

  @Field(() => Int)
  amount?: number;

  @Field(() => Currency)
  currency?: Currency;

  @Field(() => OfferStatus)
  status?: OfferStatus;

  @Field(() => Entity)
  entity?: Entity;

  @Field(() => Transaction)
  transaction?: Transaction;

  @Field(() => GraphQLISODateTime)
  createdAt?: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt?: Date;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;
}
