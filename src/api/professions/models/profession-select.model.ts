interface ProfessionPrismaSelect {
  id?: boolean;
  name?: boolean;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface ProfessionSelect {
  select?: ProfessionPrismaSelect;
}
