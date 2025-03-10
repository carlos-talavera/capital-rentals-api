import type { CityWhereUniqueInput } from '@/api/cities/dto';
import type { Currency } from '@prisma/client';

export interface PropertyDetailsForMatch {
  city: CityWhereUniqueInput;
  price: number;
  currency: Currency;
}
