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
import { AuthUser } from '@/shared/auth/models';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
} from '@/shared/decorators';
import { NotFoundException } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';

@Resolver(() => EntityConnection)
export class EntityConnectionResolver {
  constructor(
    private readonly entityConnectionService: EntityConnectionService,
  ) {}

  @Query(() => EntityConnection)
  public async entityConnection(
    @Args() args: EntityConnectionArgs,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<EntityConnectionSelect>,
  ): Promise<EntityConnection> {
    const response = await this.entityConnectionService.findOne(
      args,
      fields,
      user,
    );

    if (!response) {
      throw new NotFoundException();
    }

    return response;
  }

  @Query(() => [EntityConnection])
  public async entityConnections(
    @GraphQLWhere() @Args() args: EntityConnectionsArgs,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<EntityConnectionSelect>,
  ): Promise<EntityConnection[]> {
    return this.entityConnectionService.findAll(args, fields, user);
  }

  @Query(() => [ProcessedConnection])
  public async processedConnections(
    @GraphQLWhere() @Args() args: ProcessedConnectionsArgs,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<ProcessedConnectionSelect>,
  ): Promise<ProcessedConnection[]> {
    return this.entityConnectionService.getProcessedConnections(
      args,
      fields,
      user,
    );
  }

  @Mutation(() => EntityConnection)
  public async createEmploymentConnection(
    @Args('data') data: EntityConnectionCreateForEmploymentInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<EntityConnectionSelect>,
  ): Promise<EntityConnection> {
    return this.entityConnectionService.createEmployment(data, fields, user);
  }

  @Mutation(() => EntityConnection)
  public async createPartnershipConnection(
    @Args('data') data: EntityConnectionCreateForPartnershipInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<EntityConnectionSelect>,
  ): Promise<EntityConnection> {
    return this.entityConnectionService.createPartnership(data, fields, user);
  }
}
