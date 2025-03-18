import { EntitiesArgs, EntityArgs } from '@/api/entities/dto';
import { EntityService } from '@/api/entities/entity.service';
import { Entity, EntitySelect } from '@/api/entities/models';
import { AuthGuard } from '@/shared/auth/auth.guard';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
  Session,
} from '@/shared/decorators';
import { SessionWithMetadata } from '@/shared/types';
import { NotFoundException, UseGuards } from '@nestjs/common';
import { Args, Query, Resolver } from '@nestjs/graphql';

@Resolver(() => Entity)
export class EntityResolver {
  constructor(private readonly entityService: EntityService) {}

  @UseGuards(AuthGuard)
  @Query(() => Entity)
  public async entity(
    @Args() args: EntityArgs,
    @GraphQLFields() { fields }: IGraphQLFields<EntitySelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Entity> {
    const response = await this.entityService.findOne(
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
  @Query(() => [Entity])
  public async entities(
    @GraphQLWhere() @Args() args: EntitiesArgs,
    @GraphQLFields() { fields }: IGraphQLFields<EntitySelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Entity[]> {
    return this.entityService.findAll(args, fields, session.metadata);
  }
}
