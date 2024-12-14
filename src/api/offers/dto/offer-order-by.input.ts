import { EntityOrderByInput } from '@/api/entities/dto';
import { TransactionOrderByInput } from '@/api/transactions/dto';
import { OrderByArg } from '@/shared/utils';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class OfferOrderByInput {
  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  id?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  uuid?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  amount?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  currency?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  status?: OrderByArg;

  @IsOptional()
  @ValidateNested()
  @Type(() => EntityOrderByInput)
  @Field(() => EntityOrderByInput, { nullable: true })
  entity?: EntityOrderByInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => TransactionOrderByInput)
  @Field(() => TransactionOrderByInput, { nullable: true })
  transaction?: TransactionOrderByInput;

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
