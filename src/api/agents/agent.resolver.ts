import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { UserWhereUniqueInput } from 'src/api/users/dto';
import { AuthUser } from 'src/shared/auth/models';
import { GraphQLFields, IGraphQLFields } from 'src/shared/decorators';
import { AgentService } from './agent.service';
import { AgentCreateInput, AgentUpdateInput } from './dto';
import { Agent, AgentSelect } from './models';

@Resolver(() => Agent)
export class AgentResolver {
  constructor(private agentService: AgentService) {}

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
    @Args('where') where: UserWhereUniqueInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<AgentSelect>,
  ): Promise<Agent> {
    return this.agentService.update(data, where, fields, user);
  }
}
