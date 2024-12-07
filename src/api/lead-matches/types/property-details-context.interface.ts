import { Transaction } from 'src/api/transactions/models';
import { SharedContext } from './shared-context.interface';

export interface PropertyDetailsContext extends SharedContext {
  transaction: Transaction;
}
