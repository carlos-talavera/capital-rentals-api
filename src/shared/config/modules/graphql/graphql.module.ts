import { Logger, Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';

import {
  ConfigService,
  FilterTransformationModule,
  PrismaModule,
} from 'src/shared/modules';

import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import {
  AgencyModule,
  AgentModule,
  CityModule,
  CountryModule,
  EntityModule,
  LeadInterestModule,
  LeadModule,
  ParticipantModule,
  ProfessionModule,
  PropertyModule,
  PropertyOwnerModule,
  StateModule,
  TransactionModule,
  UserModule,
} from 'src/api';
import { IGraphQLError } from './models/context.interface';
import { registerGraphQLEnums } from './setup/register-graphql-enums';

@Module({
  imports: [
    PrismaModule,
    FilterTransformationModule,
    UserModule,
    EntityModule,
    AgencyModule,
    AgentModule,
    ProfessionModule,
    CountryModule,
    StateModule,
    CityModule,
    LeadInterestModule,
    LeadModule,
    PropertyModule,
    PropertyOwnerModule,
    TransactionModule,
    ParticipantModule,
    GraphQLModule.forRootAsync<ApolloDriverConfig>({
      driver: ApolloDriver,
      useFactory: async (configService: ConfigService) => ({
        ...configService.graphql,
        context: ({ req, res }) => ({ req, res }),
        formatError: (error: any) => {
          const errorMessage =
            error.message ||
            error.extensions?.exception?.response?.message ||
            error?.extensions?.response?.message;

          Logger.error(errorMessage);

          const graphQLFormattedError: IGraphQLError = {
            name:
              error.extensions?.exception?.response?.error ||
              'Internal Server Error',
            code: error.extensions?.code || 'INTERNAL_SERVER_ERROR',
            status: error.extensions?.exception?.status || 500,
            message: errorMessage || 'Something went wrong',
          };

          return graphQLFormattedError;
        },
      }),
      inject: [ConfigService],
    }),
  ],
})
export class GraphqlModule {
  constructor() {
    registerGraphQLEnums();
  }
}
