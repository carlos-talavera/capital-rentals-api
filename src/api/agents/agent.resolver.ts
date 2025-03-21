import { AgentService } from '@/api/agents/agent.service';
import {
  AgentArgs,
  AgentUpdateInput,
  AgentWhereUniqueInput,
} from '@/api/agents/dto';
import { Agent, AgentSelect } from '@/api/agents/models';
import { Workspace, WorkspaceSelect } from '@/api/workspaces/models';
import { AuthGuard } from '@/shared/auth/auth.guard';
import { GraphQLFields, IGraphQLFields, Session } from '@/shared/decorators';
import { SessionWithMetadata } from '@/shared/types';
import { NotFoundException, UseGuards } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { intersection, pick } from 'lodash';
import { RecipeUserId } from 'supertokens-node';
import { updateEmailOrPassword } from 'supertokens-node/recipe/emailpassword';
import { updateUserMetadata } from 'supertokens-node/recipe/usermetadata';

@Resolver(() => Agent)
export class AgentResolver {
  constructor(private readonly agentService: AgentService) {}

  @UseGuards(AuthGuard)
  @Query(() => Agent)
  public async agent(
    @Args() args: AgentArgs,
    @GraphQLFields() { fields }: IGraphQLFields<AgentSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Agent> {
    const response = await this.agentService.findOne(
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
  @Query(() => [Workspace])
  public async agentWorkspaces(
    @GraphQLFields() { fields }: IGraphQLFields<WorkspaceSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Workspace[]> {
    return this.agentService.getWorkspaces(fields, session.metadata);
  }

  @UseGuards(AuthGuard)
  @Mutation(() => Agent)
  public async updateAgent(
    @Args('data') data: AgentUpdateInput,
    @Args('where') where: AgentWhereUniqueInput,
    @GraphQLFields() { fields }: IGraphQLFields<AgentSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Agent> {
    const user = session.metadata;
    const response = await this.agentService.update(data, where, fields, user);

    const userId = session.getUserId();

    if (data.email) {
      await updateEmailOrPassword({
        recipeUserId: new RecipeUserId(userId),
        email: data.email,
      });
      await session.mergeIntoAccessTokenPayload({
        email: data.email,
      });
    }

    const commonUserFields = intersection(Object.keys(data), Object.keys(user));
    const commonEntityFields = intersection(
      Object.keys(data.entity),
      Object.keys(user.entity),
    );

    const updatedUserFields = pick(data, commonUserFields);
    const updatedEntityFields = pick(data.entity, commonEntityFields);

    await updateUserMetadata(userId, {
      ...(user as any),
      ...updatedUserFields,
      entity: {
        ...user.entity,
        ...updatedEntityFields,
      },
    });

    return response;
  }
}
