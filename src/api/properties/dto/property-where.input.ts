import { PropertyUseNullableListFilter } from '@/api/properties/dto';
import { PropertyAccessListRelationFilter } from '@/api/property-accesses/dto';
import { PropertyDetailWhereInput } from '@/api/property-details/dto';
import { PropertyFolioListRelationFilter } from '@/api/property-folios/dto';
import { PropertyMediaListRelationFilter } from '@/api/property-media/dto';
import { PropertyOwnerWhereInput } from '@/api/property-owners/dto';
import { TransactionListRelationFilter } from '@/api/transactions/dto';
import {
  BooleanFilter,
  DateTimeFilter,
  NumberFilter,
  StringFilter,
} from '@/shared/modules';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class PropertyWhereInput {
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => PropertyWhereInput)
  @Field(() => [PropertyWhereInput], { nullable: true })
  OR?: PropertyWhereInput[];

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter | number;

  @IsOptional()
  @Field(() => String, { nullable: true })
  uuid?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  code?: StringFilter | string;

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyUseNullableListFilter)
  @Field(() => PropertyUseNullableListFilter, { nullable: true })
  uses?: PropertyUseNullableListFilter;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  cadastralPlan?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  cadastralNumber?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  parcelNumber?: StringFilter | string;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  mortgageLien?: BooleanFilter | boolean;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  lienHolder?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  phone?: StringFilter | string;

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
  @Type(() => PropertyFolioListRelationFilter)
  @Field(() => PropertyFolioListRelationFilter, { nullable: true })
  folios?: PropertyFolioListRelationFilter;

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
  @ValidateNested()
  @Type(() => TransactionListRelationFilter)
  @Field(() => TransactionListRelationFilter, { nullable: true })
  transactions?: TransactionListRelationFilter;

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
