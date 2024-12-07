import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { AuthUser } from 'src/shared/auth/models';
import { GraphQLFields, IGraphQLFields } from 'src/shared/decorators';
import { EntityWhereUniqueInput } from '../entities/dto';
import { AgencyService } from './agency.service';
import { AgencyCreateInput, AgencyUpdateInput } from './dto';
import { Agency, AgencySelect } from './models';

@Resolver(() => Agency)
export class AgencyResolver {
  constructor(private agencyService: AgencyService) {}

  @Query(() => Agency)
  public async getAgencyOwner(
    @Args('where') where: EntityWhereUniqueInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<AgencySelect>,
  ): Promise<Agency> {
    return this.agencyService.getOwnerAgent(where, fields, user);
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
    @Args('where') where: EntityWhereUniqueInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<AgencySelect>,
  ): Promise<Agency> {
    return this.agencyService.update(data, where, fields, user);
  }
}
