import { Field, InputType } from '@nestjs/graphql';
import { EntityType } from '@prisma/client';
import { IsOptional } from 'class-validator';
import { EntityConnectionListRelationFilter } from 'src/api/entity-connections/dto';
import {
  DateTimeFilter,
  NumberFilter,
  StringFilter,
} from 'src/shared/modules/filters/common/dto';

@InputType()
export class EntityWhereInput {
  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter;

  @IsOptional()
  @Field(() => String, { nullable: true })
  uuid?: string;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  firstName?: StringFilter;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  lastName?: StringFilter;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  email?: StringFilter;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  phone?: StringFilter;

  @IsOptional()
  @Field(() => EntityType, { nullable: true })
  type?: EntityType;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  avatar?: StringFilter;

  @IsOptional()
  @Field(() => EntityConnectionListRelationFilter, { nullable: true })
  connections?: EntityConnectionListRelationFilter;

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
