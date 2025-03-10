import type { CityWhereUniqueInput } from '@/api/cities/dto';
import type { Currency, TransactionType } from '@prisma/client';

export interface PropertyDetailsForMatch {
  transactionType: TransactionType;
  city: CityWhereUniqueInput;
  price: number;
  currency: Currency;
}
