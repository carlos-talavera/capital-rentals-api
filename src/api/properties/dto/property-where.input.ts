import { CityWhereInput } from '@/api/cities/dto';
import { PropertyPurposeNullableListFilter } from '@/api/properties/dto';
import { PropertyAccessListRelationFilter } from '@/api/property-accesses/dto';
import { PropertyDetailWhereInput } from '@/api/property-details/dto';
import { PropertyMediaListRelationFilter } from '@/api/property-media/dto';
import { PropertyOwnerWhereInput } from '@/api/property-owners/dto';
import {
  DateTimeFilter,
  NumberFilter,
  StringFilter,
  StringFilterOrStringScalar,
} from '@/shared/modules';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class PropertyWhereInput {
  @IsOptional()
  @Field(() => [PropertyWhereInput], { nullable: true })
  OR?: PropertyWhereInput[];

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter | number;

  @IsOptional()
  @Field(() => String, { nullable: true })
  uuid?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilterOrStringScalar, { nullable: true })
  code?: StringFilter | string;

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyPurposeNullableListFilter)
  @Field(() => PropertyPurposeNullableListFilter, { nullable: true })
  purposes?: PropertyPurposeNullableListFilter;

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyOwnerWhereInput)
  @Field(() => PropertyOwnerWhereInput, { nullable: true })
  owner?: PropertyOwnerWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyMediaListRelationFilter)
  @Field(() => PropertyMediaListRelationFilter, { nullable: true })
  media?: PropertyMediaListRelationFilter;

  @IsOptional()
  @ValidateNested()
  @Type(() => CityWhereInput)
  @Field(() => CityWhereInput, { nullable: true })
  city?: CityWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyDetailWhereInput)
  @Field(() => PropertyDetailWhereInput, { nullable: true })
  details?: PropertyDetailWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyAccessListRelationFilter)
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
