import { OfferCreateWithoutTransactionInput } from '@/api/offers/dto';
import { PropertyCreateOneWithoutTransactionsInput } from '@/api/properties/dto';
import { Field, InputType, Int } from '@nestjs/graphql';
import { TransactionType } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsDateString,
  IsEnum,
  IsInt,
  IsOptional,
  Max,
  Min,
  ValidateNested,
} from 'class-validator';

@InputType()
export class TransactionCreateInput {
  @IsEnum(TransactionType)
  @Field(() => TransactionType)
  type: TransactionType;

  @IsDateString()
  @Field(() => String)
  expireDate: string;

  @IsDateString()
  @Field(() => String)
  publishDate: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Field(() => Int, { nullable: true })
  maxTenants?: number;

  @IsInt()
  @Min(1)
  @Max(100)
  @Field(() => Int)
  feePercentage: number;

  @ValidateNested()
  @Type(() => PropertyCreateOneWithoutTransactionsInput)
  @Field(() => PropertyCreateOneWithoutTransactionsInput)
  property: PropertyCreateOneWithoutTransactionsInput;

  @ValidateNested()
  @Type(() => OfferCreateWithoutTransactionInput)
  @Field(() => OfferCreateWithoutTransactionInput)
  price: OfferCreateWithoutTransactionInput;
}
