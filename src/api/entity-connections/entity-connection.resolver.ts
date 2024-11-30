import { NotFoundException } from '@nestjs/common';
import { Args, Query, Resolver } from '@nestjs/graphql';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
} from 'src/shared/decorators';
import { EntityConnectionArgs, EntityConnectionsArgs } from './dto';
import { EntityConnectionService } from './entity-connection.service';
import { EntityConnection, EntityConnectionSelect } from './models';

@Resolver(() => EntityConnection)
export class EntityConnectionResolver {
  constructor(private entityConnectionService: EntityConnectionService) {}

  @Query(() => EntityConnection)
  async entityConnection(
    @Args() args: EntityConnectionArgs,
    @GraphQLFields() { fields }: IGraphQLFields<EntityConnectionSelect>,
  ): Promise<EntityConnection> {
    const response = await this.entityConnectionService.findOne(args, fields);

    if (!response) {
      throw new NotFoundException();
    }

    return response;
  }

  @Query(() => [EntityConnection])
  async entityConnections(
    @GraphQLWhere() @Args() args: EntityConnectionsArgs,
    @GraphQLFields() { fields }: IGraphQLFields<EntityConnectionSelect>,
  ): Promise<EntityConnection[]> {
    return this.entityConnectionService.findAll(args, fields);
  }
}
