interface WorkspacePrismaSelect {
  firstName?: boolean;
  lastName?: boolean;
  avatar?: boolean;
  type?: boolean;
}

export interface WorkspaceSelect {
  select?: WorkspacePrismaSelect;
}
