import { Currency, TransactionType } from '@prisma/client';

export interface PropertyDetails {
  transactionType: TransactionType;
  cityId: number;
  price: number;
  currency: Currency;
}
