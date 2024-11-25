import { Module } from '@nestjs/common';

import { TransactionFilterService } from './transaction-filter.service';

@Module({
  providers: [TransactionFilterService],
  exports: [TransactionFilterService],
})
export class TransactionFilterModule {}
