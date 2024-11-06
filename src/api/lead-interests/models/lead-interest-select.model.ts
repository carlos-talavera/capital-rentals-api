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
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface LeadInterestSelect {
  select?: LeadInterestPrismaSelect;
}
