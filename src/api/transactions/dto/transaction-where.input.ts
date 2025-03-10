import { OfferListRelationFilter } from '@/api/offers/dto';
import { ParticipantListRelationFilter } from '@/api/participants/dto';
import { PropertyWhereInput } from '@/api/properties/dto';
import { DateTimeFilter, NumberFilter, StringFilter } from '@/shared/modules';
import { Field, InputType } from '@nestjs/graphql';
import { Currency, TransactionStatus, TransactionType } from '@prisma/client';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class TransactionWhereInput {
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => TransactionWhereInput)
  @Field(() => [TransactionWhereInput], { nullable: true })
  AND?: TransactionWhereInput[];

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => TransactionWhereInput)
  @Field(() => [TransactionWhereInput], { nullable: true })
  OR?: TransactionWhereInput[];

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter | number;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  uuid?: StringFilter | string;

  @IsOptional()
  @Field(() => TransactionType, { nullable: true })
  type?: TransactionType;

  @IsOptional()
  @Field(() => TransactionStatus, { nullable: true })
  status?: TransactionStatus;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  expireDate?: DateTimeFilter | Date;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  publishDate?: DateTimeFilter | Date;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  price?: NumberFilter | number;

  @IsOptional()
  @Field(() => Currency, { nullable: true })
  priceCurrency?: Currency;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  maxTenants?: NumberFilter | number;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  feePercentage?: NumberFilter | number;

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyWhereInput)
  @Field(() => PropertyWhereInput, { nullable: true })
  property?: PropertyWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => OfferListRelationFilter)
  @Field(() => OfferListRelationFilter, { nullable: true })
  offers?: OfferListRelationFilter;

  @IsOptional()
  @ValidateNested()
  @Type(() => ParticipantListRelationFilter)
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
