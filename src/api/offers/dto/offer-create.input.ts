import { Field, InputType } from '@nestjs/graphql';
import { TransactionCreateOneWithoutOffersInput } from 'src/api/transactions/dto';
import { OfferCreateWithoutTransactionInput } from './';

@InputType()
export class OfferCreateInput extends OfferCreateWithoutTransactionInput {
  @Field(() => TransactionCreateOneWithoutOffersInput)
  transaction: TransactionCreateOneWithoutOffersInput;
}
