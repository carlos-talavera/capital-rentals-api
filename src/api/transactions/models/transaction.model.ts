import { Offer } from '@/api/offers/models';
import { Participant } from '@/api/participants/models';
import { Property } from '@/api/properties/models';
import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { Currency, TransactionStatus, TransactionType } from '@prisma/client';

@ObjectType()
export class Transaction {
  @Field(() => Int)
  id?: number;

  @Field(() => String)
  uuid?: string;

  @Field(() => TransactionType)
  type?: TransactionType;

  @Field(() => TransactionStatus)
  status?: TransactionStatus;

  @Field(() => GraphQLISODateTime)
  expireDate?: Date;

  @Field(() => GraphQLISODateTime)
  publishDate?: Date;

  @Field(() => Int)
  price?: number;

  @Field(() => Currency)
  priceCurrency?: Currency;

  @Field(() => Int, { nullable: true })
  maxTenants?: number;

  @Field(() => Int)
  feePercentage?: number;

  @Field(() => Property)
  property?: Property;

  @Field(() => [Offer])
  offers?: Offer[];

  @Field(() => [Participant])
  participants?: Participant[];

  @Field(() => GraphQLISODateTime)
  createdAt?: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt?: Date;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;
}
