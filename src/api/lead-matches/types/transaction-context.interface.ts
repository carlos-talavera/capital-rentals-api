import { SharedContext } from './shared-context.interface';

export interface TransactionContext extends SharedContext {
  transactionUuid: string;
}
