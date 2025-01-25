import { AddressWhereInput } from '@/api/addresses/dto';
import { EntityListRelationFilter } from '@/api/entities/dto';
import { EntityConnectionListRelationFilter } from '@/api/entity-connections/dto';
import {
  DateTimeFilter,
  NumberFilter,
  StringFilter,
  StringFilterOrStringScalar,
} from '@/shared/modules';
import { Field, InputType } from '@nestjs/graphql';
import { EntityType } from '@prisma/client';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class EntityWhereInput {
  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter | number;

  @IsOptional()
  @Field(() => StringFilterOrStringScalar, { nullable: true })
  uuid?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilterOrStringScalar, { nullable: true })
  firstName?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilterOrStringScalar, { nullable: true })
  lastName?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilterOrStringScalar, { nullable: true })
  email?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilterOrStringScalar, { nullable: true })
  phone?: StringFilter | string;

  @IsOptional()
  @Field(() => EntityType, { nullable: true })
  type?: EntityType;

  @IsOptional()
  @Field(() => StringFilterOrStringScalar, { nullable: true })
  avatar?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilterOrStringScalar, { nullable: true })
  identityNumber?: StringFilter | string;

  @IsOptional()
  @ValidateNested()
  @Type(() => EntityWhereInput)
  @Field(() => EntityWhereInput, { nullable: true })
  createdBy?: EntityWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => AddressWhereInput)
  @Field(() => AddressWhereInput, { nullable: true })
  address?: AddressWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => EntityListRelationFilter)
  @Field(() => EntityListRelationFilter, { nullable: true })
  entities?: EntityListRelationFilter;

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
