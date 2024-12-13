import { ParticipantCreateWithoutTransactionInput } from '@/api/participants/dto';
import { TransactionCreateOneWithoutParticipantsInput } from '@/api/transactions/dto';
import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class ParticipantCreateInput extends ParticipantCreateWithoutTransactionInput {
  @Field(() => TransactionCreateOneWithoutParticipantsInput)
  transaction: TransactionCreateOneWithoutParticipantsInput;
}
