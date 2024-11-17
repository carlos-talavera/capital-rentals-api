import { Field, InputType } from '@nestjs/graphql';
import { TransactionCreateNestedOneWithoutOffersInput } from 'src/api/transactions/dto';
import { OfferCreateWithoutTransactionInput } from './';

@InputType()
export class OfferCreateInput extends OfferCreateWithoutTransactionInput {
  @Field(() => TransactionCreateNestedOneWithoutOffersInput)
  transaction: TransactionCreateNestedOneWithoutOffersInput;
}
