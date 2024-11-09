import { Field, InputType } from '@nestjs/graphql';
import { PropertyFurnishing, PropertyType } from '@prisma/client';
import { IsOptional } from 'class-validator';
import {
  BooleanFilter,
  DateTimeFilter,
  NumberFilter,
  StringFilter,
} from 'src/shared/modules/filters/dto';

@InputType()
export class PropertyDetailWhereInput {
  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter;

  @IsOptional()
  @Field(() => String, { nullable: true })
  uuid?: string;

  @IsOptional()
  @Field(() => PropertyType, { nullable: true })
  type?: PropertyType;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  neighborhood?: StringFilter;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  zipCode?: StringFilter;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  bedrooms?: NumberFilter;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  bathrooms?: NumberFilter;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  squareMeters?: NumberFilter;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  stories?: NumberFilter;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  parkingSpots?: NumberFilter;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  price?: NumberFilter;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  age?: NumberFilter;

  @IsOptional()
  @Field(() => PropertyFurnishing, { nullable: true })
  furnishing?: PropertyFurnishing;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  petFriendly?: BooleanFilter;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  airConditioning?: BooleanFilter;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  backyard?: BooleanFilter;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  frontYard?: BooleanFilter;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  garage?: BooleanFilter;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  terrace?: BooleanFilter;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  pool?: BooleanFilter;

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
