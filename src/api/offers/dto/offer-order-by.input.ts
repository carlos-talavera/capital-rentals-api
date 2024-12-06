import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';
import { EntityOrderByInput } from 'src/api/entities/dto';
import { TransactionOrderByInput } from 'src/api/transactions/dto';
import { OrderByArg } from 'src/shared/utils';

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
  @Field(() => EntityOrderByInput, { nullable: true })
  entity?: EntityOrderByInput;

  @IsOptional()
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
