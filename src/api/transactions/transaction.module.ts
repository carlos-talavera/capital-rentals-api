import { TransactionResolver } from '@/api/transactions/transaction.resolver';
import { TransactionService } from '@/api/transactions/transaction.service';
import { TransactionValidator } from '@/api/transactions/transaction.validator';
import { Module } from '@nestjs/common';

@Module({
  imports: [],
  providers: [TransactionService, TransactionResolver, TransactionValidator],
  exports: [TransactionService, TransactionValidator],
})
export class TransactionModule {}
