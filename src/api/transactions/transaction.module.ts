import { Module } from '@nestjs/common';
import { PropertyService } from '../properties/property.service';
import { TransactionResolver } from './transaction.resolver';
import { TransactionService } from './transaction.service';

@Module({
  imports: [],
  providers: [TransactionService, TransactionResolver, PropertyService],
})
export class TransactionModule {}
