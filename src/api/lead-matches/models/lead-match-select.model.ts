import { LeadMatchEntitySelect, LeadMatchInfoSelect } from './';

interface LeadMatchPrismaSelect {
  entity?: LeadMatchEntitySelect;
  leads?: LeadMatchInfoSelect;
}

export interface LeadMatchSelect {
  select?: LeadMatchPrismaSelect;
}
