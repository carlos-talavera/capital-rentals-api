import { OfferCreateWithoutTransactionInput } from '@/api/offers/dto';
import { PropertyCreateOneWithoutTransactionsInput } from '@/api/properties/dto';
import { Field, InputType, Int } from '@nestjs/graphql';
import { TransactionType } from '@prisma/client';
import { IsDateString, IsEnum, IsInt, IsOptional, Min } from 'class-validator';

@InputType()
export class TransactionCreateInput {
  @IsEnum(TransactionType)
  @Field(() => TransactionType)
  type: TransactionType;

  @IsDateString()
  @Field(() => String)
  expireAt: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Field(() => Int, { nullable: true })
  maxTenants?: number;

  @Field(() => PropertyCreateOneWithoutTransactionsInput)
  property: PropertyCreateOneWithoutTransactionsInput;

  @Field(() => OfferCreateWithoutTransactionInput)
  offer: OfferCreateWithoutTransactionInput;
}
