import { Field, InputType } from '@nestjs/graphql';
import { EntityCreateOneWithoutOffersInput } from 'src/api/entities/dto';
import { TransactionCreateOneWithoutOffersInput } from 'src/api/transactions/dto';
import { OfferCreateWithoutTransactionInput } from './';

@InputType()
export class OfferCreateInput extends OfferCreateWithoutTransactionInput {
  @Field(() => TransactionCreateOneWithoutOffersInput)
  transaction: TransactionCreateOneWithoutOffersInput;

  @Field(() => EntityCreateOneWithoutOffersInput)
  entity: EntityCreateOneWithoutOffersInput;
}
