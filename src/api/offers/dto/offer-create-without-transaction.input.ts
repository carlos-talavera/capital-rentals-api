import { Field, InputType, Int } from '@nestjs/graphql';
import { Currency, OfferStatus } from '@prisma/client';
import { IsEnum, IsInt, IsOptional, Min } from 'class-validator';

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
  @IsEnum(OfferStatus)
  @Field(() => OfferStatus, { nullable: true })
  status?: OfferStatus;
}
