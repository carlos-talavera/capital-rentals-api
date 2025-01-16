import { Logger, Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';

import {
  AgencyModule,
  AgentModule,
  CityModule,
  CountryModule,
  EntityConnectionModule,
  EntityModule,
  LeadInterestModule,
  LeadMatchModule,
  LeadModule,
  OfferModule,
  ParticipantModule,
  ProfessionModule,
  PropertyModule,
  PropertyOwnerModule,
  PublicUserModule,
  StateModule,
  TransactionModule,
  UserModule,
} from '@/api';
import { GraphQLError } from '@/shared/config/modules/graphql/models/context.interface';
import { StringFilterOrStringScalar } from '@/shared/config/modules/graphql/scalars/string-filter-or-string.scalar';
import { registerGraphQLEnums } from '@/shared/config/modules/graphql/setup/register-graphql-enums';
import { ConfigService, PrismaModule } from '@/shared/modules';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';

@Module({
  imports: [
    PrismaModule,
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
    EntityConnectionModule,
    LeadMatchModule,
    OfferModule,
    PublicUserModule,
    StringFilterOrStringScalar,
    GraphQLModule.forRootAsync<ApolloDriverConfig>({
      driver: ApolloDriver,
      useFactory: async (configService: ConfigService) => ({
        ...configService.graphql,
        context: ({ req, res }) => ({ req, res }),
        formatError: (error: any) => {
          const errorMessage =
            error.extensions?.originalError?.message ||
            error.message ||
            error?.extensions?.response?.message;

          Logger.error(errorMessage);

          const graphQLFormattedError: GraphQLError = {
            name:
              error.extensions?.originalError?.error || 'Internal Server Error',
            code: error.extensions?.code || 'INTERNAL_SERVER_ERROR',
            status:
              error.extensions?.status ||
              error.extensions?.originalError?.statusCode ||
              500,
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
