import { AgencyService } from '@/api/agencies/agency.service';
import {
  AgencyCreateInput,
  AgencyUpdateInput,
  AgencyWhereUniqueInput,
} from '@/api/agencies/dto';
import { Agency, AgencySelect } from '@/api/agencies/models';
import { Agent, AgentSelect } from '@/api/agents/models';
import { EntityArgs } from '@/api/entities/dto';
import { AuthUser } from '@/shared/auth/models';
import { GraphQLFields, IGraphQLFields } from '@/shared/decorators';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';

@Resolver(() => Agency)
export class AgencyResolver {
  constructor(private readonly agencyService: AgencyService) {}

  @Query(() => Agent)
  public async agencyOwner(
    @Args() args: EntityArgs,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<AgentSelect>,
  ): Promise<Agent> {
    return this.agencyService.getOwner(args, fields, user);
  }

  @Mutation(() => Agency)
  public async createAgency(
    @Args('data') data: AgencyCreateInput,
    @GraphQLFields() { fields }: IGraphQLFields<AgencySelect>,
  ): Promise<Agency> {
    return this.agencyService.create(data, fields);
  }

  @Mutation(() => Agency)
  public async updateAgency(
    @Args('data') data: AgencyUpdateInput,
    @Args('where') where: AgencyWhereUniqueInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<AgencySelect>,
  ): Promise<Agency> {
    return this.agencyService.update(data, where, fields, user);
  }
}
