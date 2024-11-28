import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { Currency, OfferStatus } from '@prisma/client';
import { Entity } from 'src/api/entities/models';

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

  @Field(() => GraphQLISODateTime)
  createdAt?: string;

  @Field(() => GraphQLISODateTime)
  updatedAt?: string;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: string;
}
