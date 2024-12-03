import { Field, InputType, Int } from '@nestjs/graphql';
import { TransactionType } from '@prisma/client';
import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsInt,
  IsOptional,
  Min,
} from 'class-validator';
import { OfferCreateWithoutTransactionInput } from 'src/api/offers/dto';
import { PropertyCreateOneWithoutTransactionsInput } from 'src/api/properties/dto';

@InputType()
export class TransactionCreateInput {
  @IsEnum(TransactionType)
  @Field(() => TransactionType)
  type: TransactionType;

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

  @Field(() => PropertyCreateOneWithoutTransactionsInput)
  property: PropertyCreateOneWithoutTransactionsInput;

  @Field(() => OfferCreateWithoutTransactionInput)
  offer: OfferCreateWithoutTransactionInput;
}
