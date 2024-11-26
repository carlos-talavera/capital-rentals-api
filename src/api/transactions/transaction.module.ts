import { Module } from '@nestjs/common';
import { TransactionFilterModule } from 'src/shared/modules';
import { TransactionResolver } from './transaction.resolver';
import { TransactionService } from './transaction.service';

@Module({
  imports: [TransactionFilterModule],
  providers: [TransactionService, TransactionResolver],
})
export class TransactionModule {}
