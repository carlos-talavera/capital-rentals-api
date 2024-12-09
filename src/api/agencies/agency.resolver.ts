import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { AuthUser } from 'src/shared/auth/models';
import { GraphQLFields, IGraphQLFields } from 'src/shared/decorators';
import { EntityArgs } from '../entities/dto';
import { AgencyService } from './agency.service';
import {
  AgencyCreateInput,
  AgencyUpdateInput,
  AgencyWhereUniqueInput,
} from './dto';
import { Agency, AgencySelect } from './models';

@Resolver(() => Agency)
export class AgencyResolver {
  constructor(private readonly agencyService: AgencyService) {}

  @Query(() => Agency)
  public async getAgencyOwner(
    @Args() args: EntityArgs,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<AgencySelect>,
  ): Promise<Agency> {
    return this.agencyService.getOwnerAgent(args, fields, user);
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
