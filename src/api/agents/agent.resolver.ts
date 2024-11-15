import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { User, UserSelect } from 'src/api/users/models';
import { GraphQLFields, IGraphQLFields } from 'src/shared/decorators';
import { AgentService } from './agent.service';
import { AgentCreateInput } from './dto';

@Resolver(() => User)
export class AgentResolver {
  constructor(private agentService: AgentService) {}

  @Mutation(() => User)
  public async createAgent(
    @Args('data') data: AgentCreateInput,
    @GraphQLFields() { fields }: IGraphQLFields<UserSelect>,
  ): Promise<User> {
    return this.agentService.create(data, fields);
  }
}
