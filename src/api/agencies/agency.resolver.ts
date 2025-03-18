import { AgencyService } from '@/api/agencies/agency.service';
import { AgencyUpdateInput, AgencyWhereUniqueInput } from '@/api/agencies/dto';
import { Agency, AgencySelect } from '@/api/agencies/models';
import { AgentEntity, AgentEntitySelect } from '@/api/agents/models';
import { AuthGuard } from '@/shared/auth/auth.guard';
import { GraphQLFields, IGraphQLFields, Session } from '@/shared/decorators';
import { SessionWithMetadata } from '@/shared/types';
import { UseGuards } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';

@Resolver(() => Agency)
export class AgencyResolver {
  constructor(private readonly agencyService: AgencyService) {}

  @UseGuards(AuthGuard)
  @Query(() => AgentEntity, { nullable: true })
  public async agencyOwner(
    @GraphQLFields() { fields }: IGraphQLFields<AgentEntitySelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<AgentEntity> {
    return this.agencyService.getOwner(fields, session.metadata);
  }

  @UseGuards(AuthGuard)
  @Mutation(() => Agency)
  public async updateAgency(
    @Args('data') data: AgencyUpdateInput,
    @Args('where') where: AgencyWhereUniqueInput,
    @GraphQLFields() { fields }: IGraphQLFields<AgencySelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Agency> {
    return this.agencyService.update(data, where, fields, session.metadata);
  }
}
