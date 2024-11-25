import { Module } from '@nestjs/common';
import {
  PropertyFilterModule,
  TransactionFilterModule,
} from 'src/shared/modules';
import { TransactionResolver } from './transaction.resolver';
import { TransactionService } from './transaction.service';

@Module({
  imports: [TransactionFilterModule, PropertyFilterModule],
  providers: [TransactionService, TransactionResolver],
})
export class TransactionModule {}
