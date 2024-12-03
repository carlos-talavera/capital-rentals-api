import { Field, InputType } from '@nestjs/graphql';

import { TransactionWhereUniqueInput } from '.';

@InputType()
export class TransactionCreateOneWithoutParticipantsInput {
  @Field(() => TransactionWhereUniqueInput)
  connect: TransactionWhereUniqueInput;
}
