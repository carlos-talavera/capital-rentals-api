import { LeadMatchEntitySelect } from 'src/api/entities/models';
import { LeadMatchInfoSelect } from 'src/api/leads/models';

interface LeadMatchPrismaSelect {
  entity?: LeadMatchEntitySelect;
  leads?: LeadMatchInfoSelect;
}

export interface LeadMatchSelect {
  select?: LeadMatchPrismaSelect;
}
