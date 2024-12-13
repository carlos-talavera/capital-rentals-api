import { TransactionResolver } from '@/api/transactions/transaction.resolver';
import { TransactionService } from '@/api/transactions/transaction.service';
import { Module } from '@nestjs/common';

@Module({
  imports: [],
  providers: [TransactionService, TransactionResolver],
  exports: [TransactionService],
})
export class TransactionModule {}
