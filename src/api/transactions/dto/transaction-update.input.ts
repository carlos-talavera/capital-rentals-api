import { Field, InputType } from '@nestjs/graphql';
import { TransactionStatus } from '@prisma/client';
import { IsEnum, IsNotIn } from 'class-validator';

@InputType()
export class TransactionUpdateInput {
  @IsEnum(TransactionStatus)
  @IsNotIn([TransactionStatus.RESERVED, TransactionStatus.IN_PROGRESS])
  @Field(() => TransactionStatus)
  status: TransactionStatus;
}
