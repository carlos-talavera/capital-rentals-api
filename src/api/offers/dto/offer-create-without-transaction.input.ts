import { Field, InputType, Int } from '@nestjs/graphql';
import { Currency } from '@prisma/client';
import { IsBoolean, IsEnum, IsInt, IsOptional, Min } from 'class-validator';

@InputType()
export class OfferCreateWithoutTransactionInput {
  @IsInt()
  @Min(100)
  @Field(() => Int)
  amount: number;

  @IsEnum(Currency)
  @Field(() => Currency)
  currency: Currency;

  @IsOptional()
  @IsBoolean()
  @Field(() => Boolean, { nullable: true })
  override?: boolean;
}
