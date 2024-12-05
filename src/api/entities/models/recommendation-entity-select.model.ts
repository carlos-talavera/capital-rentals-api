interface RecommendationEntityPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  firstName?: boolean;
  lastName?: boolean;
  email?: boolean;
  phone?: boolean;
  type?: boolean;
  avatar?: boolean;
}

export interface RecommendationEntitySelect {
  select?: RecommendationEntityPrismaSelect;
}
