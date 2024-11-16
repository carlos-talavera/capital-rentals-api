import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { TransactionStatus, TransactionType } from '@prisma/client';
import { Offer } from 'src/api/offers/models';
import { Participant } from 'src/api/participants/models';
import { Property } from 'src/api/properties/models';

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

  @Field(() => Date)
  expireAt?: Date;

  @Field(() => Boolean)
  isPublic?: boolean;

  @Field(() => Int, { nullable: true })
  maxTenants?: number;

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
