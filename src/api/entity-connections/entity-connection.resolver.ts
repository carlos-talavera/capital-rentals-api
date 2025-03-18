import {
  EntityConnectionArgs,
  EntityConnectionCreateForEmploymentInput,
  EntityConnectionCreateForPartnershipInput,
  EntityConnectionsArgs,
  ProcessedConnectionsArgs,
} from '@/api/entity-connections/dto';
import { EntityConnectionService } from '@/api/entity-connections/entity-connection.service';
import {
  EntityConnection,
  EntityConnectionSelect,
  ProcessedConnection,
  ProcessedConnectionSelect,
} from '@/api/entity-connections/models';
import { AuthGuard } from '@/shared/auth/auth.guard';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
  Session,
} from '@/shared/decorators';
import { SessionWithMetadata } from '@/shared/types';
import { NotFoundException, UseGuards } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';

@Resolver(() => EntityConnection)
export class EntityConnectionResolver {
  constructor(
    private readonly entityConnectionService: EntityConnectionService,
  ) {}

  @UseGuards(AuthGuard)
  @Query(() => EntityConnection)
  public async entityConnection(
    @Args() args: EntityConnectionArgs,
    @GraphQLFields() { fields }: IGraphQLFields<EntityConnectionSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<EntityConnection> {
    const response = await this.entityConnectionService.findOne(
      args,
      fields,
      session.metadata,
    );

    if (!response) {
      throw new NotFoundException();
    }

    return response;
  }

  @UseGuards(AuthGuard)
  @Query(() => [EntityConnection])
  public async entityConnections(
    @GraphQLWhere() @Args() args: EntityConnectionsArgs,
    @GraphQLFields() { fields }: IGraphQLFields<EntityConnectionSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<EntityConnection[]> {
    return this.entityConnectionService.findAll(args, fields, session.metadata);
  }

  @UseGuards(AuthGuard)
  @Query(() => [ProcessedConnection])
  public async processedConnections(
    @GraphQLWhere() @Args() args: ProcessedConnectionsArgs,
    @GraphQLFields() { fields }: IGraphQLFields<ProcessedConnectionSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<ProcessedConnection[]> {
    return this.entityConnectionService.getProcessedConnections(
      args,
      fields,
      session.metadata,
    );
  }

  @UseGuards(AuthGuard)
  @Mutation(() => EntityConnection)
  public async createEmploymentConnection(
    @Args('data') data: EntityConnectionCreateForEmploymentInput,
    @GraphQLFields() { fields }: IGraphQLFields<EntityConnectionSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<EntityConnection> {
    return this.entityConnectionService.createEmployment(
      data,
      fields,
      session.metadata,
    );
  }

  @UseGuards(AuthGuard)
  @Mutation(() => EntityConnection)
  public async createPartnershipConnection(
    @Args('data') data: EntityConnectionCreateForPartnershipInput,
    @GraphQLFields() { fields }: IGraphQLFields<EntityConnectionSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<EntityConnection> {
    return this.entityConnectionService.createPartnership(
      data,
      fields,
      session.metadata,
    );
  }
}
