import { TransactionCreateInput } from '@/api/transactions/dto/transaction-create.input';
import { InputType } from '@nestjs/graphql';

@InputType()
export class TransactionCompleteDataInput extends TransactionCreateInput {}
