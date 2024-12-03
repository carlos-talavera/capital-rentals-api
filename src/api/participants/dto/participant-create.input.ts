import { Field, InputType } from '@nestjs/graphql';
import { TransactionCreateOneWithoutParticipantsInput } from 'src/api/transactions/dto';
import { ParticipantCreateWithoutTransactionInput } from './';

@InputType()
export class ParticipantCreateInput extends ParticipantCreateWithoutTransactionInput {
  @Field(() => TransactionCreateOneWithoutParticipantsInput)
  transaction: TransactionCreateOneWithoutParticipantsInput;
}
