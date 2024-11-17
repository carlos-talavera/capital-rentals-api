import { Field, InputType } from '@nestjs/graphql';

import { TransactionWhereUniqueInput } from './';

@InputType()
export class TransactionCreateNestedOneWithoutOffersInput {
  @Field(() => TransactionWhereUniqueInput)
  connect: TransactionWhereUniqueInput;
}
