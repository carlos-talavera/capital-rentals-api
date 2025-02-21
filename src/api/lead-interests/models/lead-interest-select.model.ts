import type { EntitySelect } from '@/api/entities/models';
import type { LeadInterestCitySelect } from '@/api/lead-interest-cities/models';
import type { LeadInterestWhereInput } from '@/api/lead-interests/dto';
import type { PropertyDetailSelect } from '@/api/property-details/models';

interface LeadInterestPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  minBudget?: boolean;
  maxBudget?: boolean;
  budgetCurrency?: boolean;
  moveInDate?: boolean;
  deal?: boolean;
  propertyUses?: boolean;
  cities?: LeadInterestCitySelect;
  interestDetails?: PropertyDetailSelect;
  entity?: EntitySelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}
export interface LeadInterestSelect {
  select?: LeadInterestPrismaSelect;
  where?: LeadInterestWhereInput;
}
