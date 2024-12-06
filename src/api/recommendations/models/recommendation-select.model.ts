import { RecommendationEntitySelect } from 'src/api/entities/models';
import { RecommendationLeadSelect } from 'src/api/leads/models';

interface RecommendationPrismaSelect {
  entity?: RecommendationEntitySelect;
  leads?: RecommendationLeadSelect;
  isOwn?: boolean;
}

export interface RecommendationSelect {
  select?: RecommendationPrismaSelect;
}
