interface PropertyMediaPrismaSelect {
  id?: boolean;
  uuid?: boolean;
  url?: boolean;
  createdAt?: boolean;
  updatedAt?: boolean;
  deletedAt?: boolean;
}

export interface PropertyMediaSelect {
  select?: PropertyMediaPrismaSelect;
}
