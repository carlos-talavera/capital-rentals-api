import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { Offer } from 'src/api/offers/models';
import { Participant } from 'src/api/participants/models';
import { Property } from 'src/api/properties/models';
import { PropertyType, TransactionStatus } from 'src/shared/types';

@ObjectType()
export class Transaction {
  @Field(() => Int)
  id?: number;

  @Field()
  uuid?: string;

  @Field(() => PropertyType)
  type?: PropertyType;

  @Field(() => TransactionStatus)
  status?: TransactionStatus;

  @Field(() => Date)
  expireAt?: Date;

  @Field()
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
