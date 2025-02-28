import { Entity } from '@/api/entities/models';
import { Transaction } from '@/api/transactions/models';
import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Appointment {
  @Field(() => Int)
  id?: number;

  @Field(() => String)
  uuid?: string;

  @Field(() => GraphQLISODateTime)
  scheduledAt?: Date;

  @Field(() => Transaction)
  transaction?: Transaction;

  @Field(() => Entity)
  entity?: Entity;

  @Field(() => GraphQLISODateTime)
  createdAt?: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt?: Date;

  @Field(() => GraphQLISODateTime)
  deletedAt?: Date;
}
