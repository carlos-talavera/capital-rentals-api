import { Field, InputType } from '@nestjs/graphql';
import { TransactionStatus, TransactionType } from '@prisma/client';
import { IsOptional } from 'class-validator';
import { OfferListRelationFilter } from 'src/api/offers/dto';
import { ParticipantListRelationFilter } from 'src/api/participants/dto';
import {
  BooleanFilter,
  DateTimeFilter,
  NumberFilter,
} from 'src/shared/modules/filters/common/dto';

@InputType()
export class TransactionWhereInput {
  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter;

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
  expireAt?: DateTimeFilter;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  isPublic?: BooleanFilter;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  maxTenants?: NumberFilter;

  @IsOptional()
  @Field(() => OfferListRelationFilter, { nullable: true })
  offers?: OfferListRelationFilter;

  @IsOptional()
  @Field(() => ParticipantListRelationFilter, { nullable: true })
  participants?: ParticipantListRelationFilter;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  createdAt?: DateTimeFilter;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  updatedAt?: DateTimeFilter;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  deletedAt?: DateTimeFilter;
}
