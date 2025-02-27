import { Entity } from '@/api/entities/models';
import { PropertyAccess } from '@/api/property-accesses/models';
import { PropertyDetail } from '@/api/property-details/models';
import { PropertyFolio } from '@/api/property-folios/models';
import { PropertyMedia } from '@/api/property-media/models';
import { Transaction } from '@/api/transactions/models';
import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { PropertyUse } from '@prisma/client';

@ObjectType()
export class Property {
  @Field(() => Int)
  id?: number;

  @Field(() => String)
  uuid?: string;

  @Field(() => String)
  code?: string;

  @Field(() => [PropertyUse])
  uses?: PropertyUse[];

  @Field(() => String, { nullable: true })
  cadastralPlan?: string;

  @Field(() => String, { nullable: true })
  cadastralNumber?: string;

  @Field(() => String, { nullable: true })
  parcelNumber?: string;

  @Field(() => Boolean, { nullable: true })
  mortgageLien?: boolean;

  @Field(() => String, { nullable: true })
  lienHolder?: string;

  @Field(() => String, { nullable: true })
  phone?: string;

  @Field(() => Entity, { nullable: true })
  owner?: Entity;

  @Field(() => [PropertyMedia])
  media?: PropertyMedia[];

  @Field(() => [PropertyFolio])
  folios?: PropertyFolio[];

  @Field(() => PropertyDetail)
  details?: PropertyDetail;

  @Field(() => [Transaction])
  transactions?: Transaction[];

  @Field(() => [PropertyAccess])
  accesses?: PropertyAccess[];

  @Field(() => GraphQLISODateTime)
  createdAt?: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt?: Date;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;
}
