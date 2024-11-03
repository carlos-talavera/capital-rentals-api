interface PropertyMediaPrismaSelect {
  id?: boolean;
  url?: boolean;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface PropertyMediaSelect {
  select?: PropertyMediaPrismaSelect;
}
