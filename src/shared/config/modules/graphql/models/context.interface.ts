import type { GraphQLFormattedError } from 'graphql';

export interface GraphQLError extends GraphQLFormattedError {
  name: string;
  code: string;
  status: string;
}
