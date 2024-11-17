import { Field, InputType, Int } from '@nestjs/graphql';
import { TransactionStatus, TransactionType } from '@prisma/client';
import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsInt,
  IsOptional,
  Min,
} from 'class-validator';
import { OfferCreateWithoutTransactionInput } from 'src/api/offers/dto';
import { PropertyCreateNestedOneWithoutTransactionsInput } from 'src/api/properties/dto';

@InputType()
export class TransactionCreateInput {
  @IsEnum(TransactionType)
  @Field(() => TransactionType)
  type: TransactionType;

  @IsEnum(TransactionStatus)
  @Field(() => TransactionStatus)
  status: TransactionStatus;

  @IsDateString()
  @Field(() => String)
  expireAt: string;

  @IsBoolean()
  @Field(() => Boolean)
  isPublic: boolean;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Field(() => Int, { nullable: true })
  maxTenants?: number;

  @Field(() => PropertyCreateNestedOneWithoutTransactionsInput)
  property: PropertyCreateNestedOneWithoutTransactionsInput;

  @Field(() => OfferCreateWithoutTransactionInput)
  offers: OfferCreateWithoutTransactionInput;
}
