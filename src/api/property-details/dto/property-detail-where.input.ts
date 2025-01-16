import {
  BooleanFilter,
  DateTimeFilter,
  NumberFilter,
  StringFilter,
  StringFilterOrStringScalar,
} from '@/shared/modules';
import { Field, InputType } from '@nestjs/graphql';
import { PropertyFurnishing, PropertyType } from '@prisma/client';
import { IsOptional } from 'class-validator';

@InputType()
export class PropertyDetailWhereInput {
  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter | number;

  @IsOptional()
  @Field(() => String, { nullable: true })
  uuid?: StringFilter | string;

  @IsOptional()
  @Field(() => PropertyType, { nullable: true })
  type?: PropertyType;

  @IsOptional()
  @Field(() => StringFilterOrStringScalar, { nullable: true })
  address?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilterOrStringScalar, { nullable: true })
  description?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilterOrStringScalar, { nullable: true })
  neighborhood?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilterOrStringScalar, { nullable: true })
  zipCode?: StringFilter | string;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  bedrooms?: NumberFilter | number;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  bathrooms?: NumberFilter | number;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  squareMeters?: NumberFilter | number;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  stories?: NumberFilter | number;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  parkingSpots?: NumberFilter | number;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  age?: NumberFilter | number;

  @IsOptional()
  @Field(() => PropertyFurnishing, { nullable: true })
  furnishing?: PropertyFurnishing;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  petFriendly?: BooleanFilter | boolean;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  airConditioning?: BooleanFilter | boolean;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  backyard?: BooleanFilter | boolean;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  frontYard?: BooleanFilter | boolean;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  garage?: BooleanFilter | boolean;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  terrace?: BooleanFilter | boolean;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  pool?: BooleanFilter | boolean;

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
