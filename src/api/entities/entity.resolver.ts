import { EntitiesArgs, EntityArgs } from '@/api/entities/dto';
import { EntityService } from '@/api/entities/entity.service';
import { Entity, EntitySelect } from '@/api/entities/models';
import { AuthUser } from '@/shared/auth/models';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
} from '@/shared/decorators';
import { NotFoundException } from '@nestjs/common';
import { Args, Query, Resolver } from '@nestjs/graphql';

@Resolver(() => Entity)
export class EntityResolver {
  constructor(private readonly entityService: EntityService) {}

  @Query(() => Entity)
  public async entity(
    @Args() args: EntityArgs,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<EntitySelect>,
  ): Promise<Entity> {
    const response = await this.entityService.findOne(args, fields, user);

    if (!response) {
      throw new NotFoundException();
    }

    return response;
  }

  @Query(() => [Entity])
  public async entities(
    @GraphQLWhere() @Args() args: EntitiesArgs,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<EntitySelect>,
  ): Promise<Entity[]> {
    return this.entityService.findAll(args, fields, user);
  }
}
