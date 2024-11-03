import { EntityInterestCitySelect } from './';

interface EntityInterestPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  minBudget?: boolean;
  maxBudget?: boolean;
  budgetCurrency?: boolean;
  householdSize?: boolean;
  moveInDate?: boolean;
  cities?: EntityInterestCitySelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface EntityInterestSelect {
  select?: EntityInterestPrismaSelect;
}
