interface ProfessionPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  name?: boolean;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface ProfessionSelect {
  select?: ProfessionPrismaSelect;
}
