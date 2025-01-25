import { OrderByArg } from '@/shared/utils';
import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

@InputType()
export class ResidentialPropertyDetailOrderByInput {
  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  id?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  uuid?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  type?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  bedrooms?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  bathrooms?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  closets?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  constructionSquareMeters?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  parkingSquareMeters?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  stories?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  floor?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  parkingSpots?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  age?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  furnished?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  petFriendly?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  airConditioning?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  backyard?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  frontYard?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  garage?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  terrace?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  pool?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  diningRoom?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  kitchen?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  gated?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  alarm?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  livingRoom?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  tvRoom?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  sewage?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  septicTank?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  serviceArea?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  waterPump?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  hotWater?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  waterTank?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  walled?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  securityGuard?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  createdAt?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  updatedAt?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  deletedAt?: OrderByArg;
}
