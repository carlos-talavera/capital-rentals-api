import { RecommendationEntitySelect } from 'src/api/entities/models';
import { RecommendationLeadSelect } from 'src/api/leads/models';

interface RecommendationPrismaSelect {
  entity?: RecommendationEntitySelect;
  leads?: RecommendationLeadSelect;
}

export interface RecommendationSelect {
  select?: RecommendationPrismaSelect;
}
