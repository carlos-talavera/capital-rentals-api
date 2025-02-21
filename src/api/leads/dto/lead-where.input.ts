import { AddressWhereInput } from '@/api/addresses/dto';
import { EntityWhereInput } from '@/api/entities/dto';
import { EntityConnectionListRelationFilter } from '@/api/entity-connections/dto';
import { LeadInterestListRelationFilter } from '@/api/lead-interests/dto';
import { OfferListRelationFilter } from '@/api/offers/dto';
import { DateTimeFilter, NumberFilter, StringFilter } from '@/shared/modules';
import { Field, InputType } from '@nestjs/graphql';
import { EntityType } from '@prisma/client';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class LeadWhereInput {
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => LeadWhereInput)
  @Field(() => [LeadWhereInput], { nullable: true })
  AND?: LeadWhereInput[];

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => LeadWhereInput)
  @Field(() => [LeadWhereInput], { nullable: true })
  OR?: LeadWhereInput[];

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter | number;

  @IsOptional()
  @Field(() => String, { nullable: true })
  uuid?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  firstName?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  lastName?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  fullName?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  email?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  phone?: StringFilter | string;

  @IsOptional()
  @Field(() => EntityType, { nullable: true })
  type?: EntityType;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  identityNumber?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  avatar?: StringFilter | string;

  @IsOptional()
  @ValidateNested()
  @Type(() => EntityWhereInput)
  @Field(() => EntityWhereInput, { nullable: true })
  createdBy?: EntityWhereInput;

  @IsOptional()
  @Field(() => AddressWhereInput, { nullable: true })
  address?: AddressWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => OfferListRelationFilter)
  @Field(() => OfferListRelationFilter, { nullable: true })
  offers?: OfferListRelationFilter;

  @IsOptional()
  @ValidateNested()
  @Type(() => LeadInterestListRelationFilter)
  @Field(() => LeadInterestListRelationFilter, { nullable: true })
  interests?: LeadInterestListRelationFilter;

  @IsOptional()
  @ValidateNested()
  @Type(() => EntityConnectionListRelationFilter)
  @Field(() => EntityConnectionListRelationFilter, { nullable: true })
  connections?: EntityConnectionListRelationFilter;

  @IsOptional()
  @ValidateNested()
  @Type(() => EntityConnectionListRelationFilter)
  @Field(() => EntityConnectionListRelationFilter, { nullable: true })
  connectionOf?: EntityConnectionListRelationFilter;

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
