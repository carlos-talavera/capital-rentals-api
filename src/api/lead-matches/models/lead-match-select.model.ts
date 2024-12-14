import type {
  LeadMatchEntitySelect,
  LeadMatchInfoSelect,
} from '@/api/lead-matches/models';

interface LeadMatchPrismaSelect {
  entity?: LeadMatchEntitySelect;
  leads?: LeadMatchInfoSelect;
}

export interface LeadMatchSelect {
  select?: LeadMatchPrismaSelect;
}
