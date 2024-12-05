import { Field, InputType } from '@nestjs/graphql';
import { EntityType } from '@prisma/client';
import { IsOptional } from 'class-validator';
import { AgencyFindOneWithoutLeadsInput } from 'src/api/agencies/dto';
import { EntityConnectionListRelationFilter } from 'src/api/entity-connections/dto';
import {
  DateTimeFilter,
  NumberFilter,
  StringFilter,
} from 'src/shared/modules/filters/dto';
import { EntityListRelationFilter } from './';

@InputType()
export class EntityWhereInput {
  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter | number;

  @IsOptional()
  @Field(() => String, { nullable: true })
  uuid?: string;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  firstName?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  lastName?: StringFilter | string;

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
  avatar?: StringFilter | string;

  @IsOptional()
  @Field(() => AgencyFindOneWithoutLeadsInput, { nullable: true })
  agency?: AgencyFindOneWithoutLeadsInput;

  @IsOptional()
  @Field(() => EntityWhereInput, { nullable: true })
  createdBy?: EntityWhereInput;

  @IsOptional()
  @Field(() => EntityListRelationFilter, { nullable: true })
  entities?: EntityListRelationFilter;

  @IsOptional()
  @Field(() => EntityConnectionListRelationFilter, { nullable: true })
  connections?: EntityConnectionListRelationFilter;

  @IsOptional()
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
