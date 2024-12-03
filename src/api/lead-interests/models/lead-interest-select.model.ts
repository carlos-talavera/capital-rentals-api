import { EntitySelect } from 'src/api/entities/models';
import { LeadInterestCitySelect } from 'src/api/lead-interest-cities/models';
import { PropertyDetailSelect } from 'src/api/property-details/models';

interface LeadInterestPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  minBudget?: boolean;
  maxBudget?: boolean;
  budgetCurrency?: boolean;
  householdSize?: boolean;
  moveInDate?: boolean;
  deal?: boolean;
  status?: boolean;
  cities?: LeadInterestCitySelect;
  interestDetails?: PropertyDetailSelect;
  entity?: EntitySelect;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}
export interface LeadInterestSelect {
  select?: LeadInterestPrismaSelect;
}
