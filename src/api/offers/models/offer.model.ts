import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { Currency, OfferStatus } from '@prisma/client';
import { Entity } from 'src/api/entities/models';
import { Transaction } from 'src/api/transactions/models';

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
