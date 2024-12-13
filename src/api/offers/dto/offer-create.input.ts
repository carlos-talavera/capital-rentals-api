import { EntityCreateOneWithoutOffersInput } from '@/api/entities/dto';
import { OfferCreateWithoutTransactionInput } from '@/api/offers/dto';
import { TransactionCreateOneWithoutOffersInput } from '@/api/transactions/dto';
import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class OfferCreateInput extends OfferCreateWithoutTransactionInput {
  @Field(() => TransactionCreateOneWithoutOffersInput)
  transaction: TransactionCreateOneWithoutOffersInput;

  @Field(() => EntityCreateOneWithoutOffersInput)
  entity: EntityCreateOneWithoutOffersInput;
}
