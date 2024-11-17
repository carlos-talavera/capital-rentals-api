import { Field, InputType, Int } from '@nestjs/graphql';
import { Currency } from '@prisma/client';
import { IsEnum, IsInt, Min } from 'class-validator';
import { EntityCreateNestedOneWithoutOffersInput } from 'src/api/entities/dto';
import { TransactionCreateNestedOneWithoutOffersInput } from 'src/api/transactions/dto';

@InputType()
export class OfferCreateInput {
  @IsInt()
  @Min(100)
  @Field(() => Int)
  amount: number;

  @IsEnum(Currency)
  @Field(() => Currency)
  currency: Currency;

  @Field(() => EntityCreateNestedOneWithoutOffersInput)
  entity: EntityCreateNestedOneWithoutOffersInput;

  @Field(() => TransactionCreateNestedOneWithoutOffersInput)
  transaction: TransactionCreateNestedOneWithoutOffersInput;
}
