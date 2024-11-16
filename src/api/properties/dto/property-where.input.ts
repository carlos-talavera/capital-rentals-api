import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';
import { CityWhereInput } from 'src/api/cities/dto';
import { EntityWhereInput } from 'src/api/entities/dto';
import { PropertyDetailWhereInput } from 'src/api/property-details/dto';
import { PropertyMediaListRelationFilter } from 'src/api/property-media/dto/property-media-list-relation-filter.input';
import { UserWhereInput } from 'src/api/users/dto';
import {
  DateTimeFilter,
  NumberFilter,
  StringFilter,
} from 'src/shared/modules/filters/dto';

@InputType()
export class PropertyWhereInput {
  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter;

  @IsOptional()
  @Field(() => String, { nullable: true })
  uuid?: string;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  address?: StringFilter;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  description?: StringFilter;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  price?: NumberFilter;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  code?: StringFilter;

  @IsOptional()
  @Field(() => UserWhereInput, { nullable: true })
  user?: UserWhereInput;

  @IsOptional()
  @Field(() => EntityWhereInput, { nullable: true })
  owner?: EntityWhereInput;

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
  @Field(() => DateTimeFilter, { nullable: true })
  createdAt?: DateTimeFilter;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  updatedAt?: DateTimeFilter;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  deletedAt?: DateTimeFilter;
}
