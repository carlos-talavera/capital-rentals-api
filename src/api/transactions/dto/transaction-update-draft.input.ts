import { TransactionUpdateInput } from '@/api/transactions/dto/transaction-update.input';
import { Field, InputType } from '@nestjs/graphql';
import { IsDateString, IsOptional } from 'class-validator';

@InputType()
export class TransactionUpdateDraftInput extends TransactionUpdateInput {
  @IsOptional()
  @IsDateString()
  @Field(() => String, { nullable: true })
  publishDate?: string;
}
