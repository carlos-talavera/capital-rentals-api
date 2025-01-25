import {
  BooleanFilter,
  DateTimeFilter,
  NumberFilter,
  StringFilter,
  StringFilterOrStringScalar,
} from '@/shared/modules';
import { Field, GraphQLISODateTime, InputType } from '@nestjs/graphql';
import { ResidentialPropertyType } from '@prisma/client';
import { IsOptional } from 'class-validator';

@InputType()
export class ResidentialPropertyDetailWhereInput {
  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter | number;

  @IsOptional()
  @Field(() => StringFilterOrStringScalar, { nullable: true })
  uuid?: StringFilter | string;

  @IsOptional()
  @Field(() => ResidentialPropertyType, { nullable: true })
  type?: ResidentialPropertyType;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  bedrooms?: NumberFilter | number;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  bathrooms?: NumberFilter | number;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  closets?: NumberFilter | number;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  constructionSquareMeters?: NumberFilter | number;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  parkingSquareMeters?: NumberFilter | number;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  stories?: NumberFilter | number;

  @IsOptional()
  @Field(() => StringFilterOrStringScalar, { nullable: true })
  floor?: StringFilter | string;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  parkingSpots?: NumberFilter | number;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  age?: NumberFilter | number;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  furnished?: BooleanFilter | boolean;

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
  @Field(() => BooleanFilter, { nullable: true })
  diningRoom?: BooleanFilter | boolean;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  kitchen?: BooleanFilter | boolean;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  gated?: BooleanFilter | boolean;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  alarm?: BooleanFilter | boolean;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  livingRoom?: BooleanFilter | boolean;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  tvRoom?: BooleanFilter | boolean;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  sewage?: BooleanFilter | boolean;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  septicTank?: BooleanFilter | boolean;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  serviceArea?: BooleanFilter | boolean;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  waterPump?: BooleanFilter | boolean;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  hotWater?: BooleanFilter | boolean;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  waterTank?: BooleanFilter | boolean;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  walled?: BooleanFilter | boolean;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  securityGuard?: BooleanFilter | boolean;

  @IsOptional()
  @Field(() => GraphQLISODateTime, { nullable: true })
  createdAt?: DateTimeFilter;

  @IsOptional()
  @Field(() => GraphQLISODateTime, { nullable: true })
  updatedAt?: DateTimeFilter;

  @IsOptional()
  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: DateTimeFilter;
}
