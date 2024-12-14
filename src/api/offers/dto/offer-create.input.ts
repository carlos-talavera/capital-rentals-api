import { EntityCreateOneWithoutOffersInput } from '@/api/entities/dto';
import { OfferCreateWithoutTransactionInput } from '@/api/offers/dto';
import { TransactionCreateOneWithoutOffersInput } from '@/api/transactions/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@InputType()
export class OfferCreateInput extends OfferCreateWithoutTransactionInput {
  @ValidateNested()
  @Type(() => TransactionCreateOneWithoutOffersInput)
  @Field(() => TransactionCreateOneWithoutOffersInput)
  transaction: TransactionCreateOneWithoutOffersInput;

  @ValidateNested()
  @Type(() => EntityCreateOneWithoutOffersInput)
  @Field(() => EntityCreateOneWithoutOffersInput)
  entity: EntityCreateOneWithoutOffersInput;
}
