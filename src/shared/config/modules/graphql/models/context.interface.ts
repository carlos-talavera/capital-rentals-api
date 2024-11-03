import { GraphQLFormattedError } from 'graphql';

export interface IGraphQLError extends GraphQLFormattedError {
  name: string;
  code: string;
  status: string;
}
