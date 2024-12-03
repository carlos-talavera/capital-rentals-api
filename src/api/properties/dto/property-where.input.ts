import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';
import { AgencyFindNestedOneWithoutPropertiesInput } from 'src/api/agencies/dto';
import { CityWhereInput } from 'src/api/cities/dto';
import { EntityWhereInput } from 'src/api/entities/dto';
import { PropertyAccessListRelationFilter } from 'src/api/property-accesses/dto';
import { PropertyDetailWhereInput } from 'src/api/property-details/dto';
import { PropertyMediaListRelationFilter } from 'src/api/property-media/dto';
import {
  DateTimeFilter,
  NumberFilter,
  StringFilter,
} from 'src/shared/modules/filters/dto';

@InputType()
export class PropertyWhereInput {
  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter | number;

  @IsOptional()
  @Field(() => String, { nullable: true })
  uuid?: string;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  address?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  description?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  code?: StringFilter | string;

  @IsOptional()
  @Field(() => EntityWhereInput, { nullable: true })
  owner?: EntityWhereInput;

  @IsOptional()
  @Field(() => AgencyFindNestedOneWithoutPropertiesInput, { nullable: true })
  agency?: AgencyFindNestedOneWithoutPropertiesInput;

  @IsOptional()
  @Field(() => PropertyMediaListRelationFilter, { nullable: true })
  media?: PropertyMediaListRelationFilter;

  @IsOptional()
  @Field(() => CityWhereInput, { nullable: true })
  city?: CityWhereInput;

  @IsOptional()
  @Field(() => PropertyDetailWhereInput, { nullable: true })
  details?: PropertyDetailWhereInput;

  @IsOptional()
  @Field(() => PropertyAccessListRelationFilter, { nullable: true })
  accesses?: PropertyAccessListRelationFilter;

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
