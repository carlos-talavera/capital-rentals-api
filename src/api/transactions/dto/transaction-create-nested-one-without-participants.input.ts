import { Field, InputType } from '@nestjs/graphql';

import { TransactionWhereUniqueInput } from './';

@InputType()
export class TransactionCreateNestedOneWithoutParticipantsInput {
  @Field(() => TransactionWhereUniqueInput)
  connect: TransactionWhereUniqueInput;
}
