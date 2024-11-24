import { Field, InputType } from '@nestjs/graphql';
import { TransactionCreateNestedOneWithoutParticipantsInput } from 'src/api/transactions/dto';
import { ParticipantCreateWithoutTransactionInput } from './';

@InputType()
export class ParticipantCreateInput extends ParticipantCreateWithoutTransactionInput {
  @Field(() => TransactionCreateNestedOneWithoutParticipantsInput)
  transaction: TransactionCreateNestedOneWithoutParticipantsInput;
}
