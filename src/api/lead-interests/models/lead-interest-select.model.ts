import { PropertyDetailSelect } from 'src/api/property-details/models';
import { LeadInterestCitySelect } from '.';

interface LeadInterestPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  minBudget?: boolean;
  maxBudget?: boolean;
  budgetCurrency?: boolean;
  householdSize?: boolean;
  moveInDate?: boolean;
  cities?: LeadInterestCitySelect;
  interestDetails?: PropertyDetailSelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface LeadInterestSelect {
  select?: LeadInterestPrismaSelect;
}
