import { AgentService } from '@/api/agents/agent.service';
import {
  AgentArgs,
  AgentUpdateInput,
  AgentWhereUniqueInput,
} from '@/api/agents/dto';
import { Agent, AgentSelect } from '@/api/agents/models';
import { Workspace, WorkspaceSelect } from '@/api/workspaces/models';
import { AuthUser } from '@/shared/auth/models';
import { GraphQLFields, IGraphQLFields } from '@/shared/decorators';
import { NotFoundException } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';

@Resolver(() => Agent)
export class AgentResolver {
  constructor(private readonly agentService: AgentService) {}

  @Query(() => Agent)
  public async agent(
    @Args() args: AgentArgs,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<AgentSelect>,
  ): Promise<Agent> {
    const response = await this.agentService.findOne(args, fields, user);

    if (!response) {
      throw new NotFoundException();
    }

    return response;
  }

  @Query(() => [Workspace])
  public async agentWorkspaces(
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<WorkspaceSelect>,
  ): Promise<Workspace[]> {
    return this.agentService.getWorkspaces(fields, user);
  }

  @Mutation(() => Agent)
  public async updateAgent(
    @Args('data') data: AgentUpdateInput,
    @Args('where') where: AgentWhereUniqueInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<AgentSelect>,
  ): Promise<Agent> {
    return this.agentService.update(data, where, fields, user);
  }
}
