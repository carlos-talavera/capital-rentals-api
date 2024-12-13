import { AgencyFindOneWithoutPropertiesInput } from '@/api/agencies/dto';
import { CityWhereInput } from '@/api/cities/dto';
import { EntityWhereInput } from '@/api/entities/dto';
import { PropertyAccessListRelationFilter } from '@/api/property-accesses/dto';
import { PropertyDetailWhereInput } from '@/api/property-details/dto';
import { PropertyMediaListRelationFilter } from '@/api/property-media/dto';
import { DateTimeFilter, NumberFilter, StringFilter } from '@/shared/modules';
import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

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
  code?: StringFilter | string;

  @IsOptional()
  @Field(() => EntityWhereInput, { nullable: true })
  owner?: EntityWhereInput;

  @IsOptional()
  @Field(() => AgencyFindOneWithoutPropertiesInput, { nullable: true })
  agency?: AgencyFindOneWithoutPropertiesInput;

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
