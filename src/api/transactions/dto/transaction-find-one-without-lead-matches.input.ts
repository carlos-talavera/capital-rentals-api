import { Field, InputType } from '@nestjs/graphql';

import { TransactionWhereUniqueInput } from '.';

@InputType()
export class TransactionFindOneWithoutLeadMatchesInput {
  @Field(() => TransactionWhereUniqueInput)
  connect: TransactionWhereUniqueInput;
}
