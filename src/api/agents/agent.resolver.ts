import { AgentService } from '@/api/agents/agent.service';
import {
  AgentCreateInput,
  AgentUpdateInput,
  AgentWhereUniqueInput,
} from '@/api/agents/dto';
import { Agent, AgentSelect } from '@/api/agents/models';
import { AuthUser } from '@/shared/auth/models';
import { GraphQLFields, IGraphQLFields } from '@/shared/decorators';
import { Args, Mutation, Resolver } from '@nestjs/graphql';

@Resolver(() => Agent)
export class AgentResolver {
  constructor(private readonly agentService: AgentService) {}

  @Mutation(() => Agent)
  public async createAgent(
    @Args('data') data: AgentCreateInput,
    @GraphQLFields() { fields }: IGraphQLFields<AgentSelect>,
  ): Promise<Agent> {
    return this.agentService.create(data, fields);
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
