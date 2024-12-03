import { Field, InputType } from '@nestjs/graphql';

import { TransactionWhereUniqueInput } from '.';

@InputType()
export class TransactionCreateOneWithoutOffersInput {
  @Field(() => TransactionWhereUniqueInput)
  connect: TransactionWhereUniqueInput;
}
