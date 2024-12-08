import { Field, InputType } from '@nestjs/graphql';
import { TransactionStatus } from '@prisma/client';
import { IsEnum } from 'class-validator';

@InputType()
export class TransactionUpdateInput {
  @IsEnum(TransactionStatus)
  @Field(() => TransactionStatus)
  status: TransactionStatus;
}
