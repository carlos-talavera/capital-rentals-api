import { NotFoundException } from '@nestjs/common';
import { Args, Query, Resolver } from '@nestjs/graphql';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
} from 'src/shared/decorators';
import { EntitiesArgs, EntityArgs } from './dto';
import { EntityService } from './entity.service';
import { Entity, EntitySelect } from './models';

@Resolver(() => Entity)
export class EntityResolver {
  constructor(private entityService: EntityService) {}

  @Query(() => Entity)
  async entity(
    @GraphQLWhere() @Args() args: EntityArgs,
    @GraphQLFields() { fields }: IGraphQLFields<EntitySelect>,
  ): Promise<Entity> {
    const response = await this.entityService.findOne(args, fields);

    if (!response) {
      throw new NotFoundException();
    }

    return response;
  }

  @Query(() => [Entity])
  async entities(
    @GraphQLWhere() @Args() args: EntitiesArgs,
    @GraphQLFields() { fields }: IGraphQLFields<EntitySelect>,
  ): Promise<Entity[]> {
    return this.entityService.findAll(args, fields);
  }
}
