import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';
import { OrderByArg } from 'src/shared/utils';

@InputType()
export class PropertyDetailOrderByInput {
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
  address?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  description?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  neighborhood?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  zipCode?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  bedrooms?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  bathrooms?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  squareMeters?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  stories?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  parkingSpots?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  age?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  furnishing?: OrderByArg;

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
  createdAt?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  updatedAt?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  deletedAt?: OrderByArg;
}
