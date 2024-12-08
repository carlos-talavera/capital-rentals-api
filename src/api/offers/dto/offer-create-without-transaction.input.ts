import { Field, InputType, Int } from '@nestjs/graphql';
import { Currency } from '@prisma/client';
import { IsEnum, IsInt, Min } from 'class-validator';

@InputType()
export class OfferCreateWithoutTransactionInput {
  @IsInt()
  @Min(100)
  @Field(() => Int)
  amount: number;

  @IsEnum(Currency)
  @Field(() => Currency)
  currency: Currency;
}
