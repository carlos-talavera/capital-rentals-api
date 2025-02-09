import { OrderByArg } from '@/shared/utils';
import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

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
  description?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  lotSquareMeters?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  constructionSquareMeters?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  parkingSquareMeters?: OrderByArg;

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
