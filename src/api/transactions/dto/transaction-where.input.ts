import { OfferListRelationFilter } from '@/api/offers/dto';
import { ParticipantListRelationFilter } from '@/api/participants/dto';
import { DateTimeFilter, NumberFilter } from '@/shared/modules';
import { Field, InputType } from '@nestjs/graphql';
import { TransactionStatus, TransactionType } from '@prisma/client';
import { IsOptional } from 'class-validator';

@InputType()
export class TransactionWhereInput {
  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter | number;

  @IsOptional()
  @Field(() => String, { nullable: true })
  uuid?: string;

  @IsOptional()
  @Field(() => TransactionType, { nullable: true })
  type?: TransactionType;

  @IsOptional()
  @Field(() => TransactionStatus, { nullable: true })
  status?: TransactionStatus;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  expireAt?: DateTimeFilter | Date;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  maxTenants?: NumberFilter | number;

  @IsOptional()
  @Field(() => OfferListRelationFilter, { nullable: true })
  offers?: OfferListRelationFilter;

  @IsOptional()
  @Field(() => ParticipantListRelationFilter, { nullable: true })
  participants?: ParticipantListRelationFilter;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  createdAt?: DateTimeFilter | Date;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  updatedAt?: DateTimeFilter | Date;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  deletedAt?: DateTimeFilter | Date;
}
