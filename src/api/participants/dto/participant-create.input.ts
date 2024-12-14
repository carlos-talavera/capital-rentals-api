import { ParticipantCreateWithoutTransactionInput } from '@/api/participants/dto';
import { TransactionCreateOneWithoutParticipantsInput } from '@/api/transactions/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@InputType()
export class ParticipantCreateInput extends ParticipantCreateWithoutTransactionInput {
  @ValidateNested()
  @Type(() => TransactionCreateOneWithoutParticipantsInput)
  @Field(() => TransactionCreateOneWithoutParticipantsInput)
  transaction: TransactionCreateOneWithoutParticipantsInput;
}
