import { Field, InputType } from '@nestjs/graphql';

import { TransactionWhereUniqueInput } from '.';

@InputType()
export class TransactionUpdateOneWithoutOffersInput {
  @Field(() => TransactionWhereUniqueInput)
  connect: TransactionWhereUniqueInput;
}
