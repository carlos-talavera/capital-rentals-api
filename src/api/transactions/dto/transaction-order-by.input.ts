import { PropertyOrderByInput } from '@/api/properties/dto';
import { OrderByArg } from '@/shared/utils';
import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

@InputType()
export class TransactionOrderByInput {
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
  status?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  expireDate?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  publishDate?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  price?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  priceCurrency?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  maxTenants?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  feePercentage?: OrderByArg;

  @IsOptional()
  @Field(() => PropertyOrderByInput, { nullable: true })
  property?: PropertyOrderByInput;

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
