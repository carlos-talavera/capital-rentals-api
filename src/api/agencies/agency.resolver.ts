import { Args, Mutation, Resolver } from '@nestjs/graphql';
import {
  EntityConnection,
  EntityConnectionSelect,
} from 'src/api/entity-connections/models';
import { UserWhereUniqueInput } from 'src/api/users/dto';
import { User, UserSelect } from 'src/api/users/models';
import { AuthUser } from 'src/shared/auth/models';
import { GraphQLFields, IGraphQLFields } from 'src/shared/decorators';
import { AgencyService } from './agency.service';
import { AgencyCreateInput, AgencyUpdateInput } from './dto';

@Resolver(() => User)
export class AgencyResolver {
  constructor(private agencyService: AgencyService) {}

  @Mutation(() => User)
  public async createAgency(
    @Args('data') data: AgencyCreateInput,
    @GraphQLFields() { fields }: IGraphQLFields<UserSelect>,
  ): Promise<User> {
    return this.agencyService.create(data, fields);
  }

  @Mutation(() => User)
  public async updateAgency(
    @Args('data') data: AgencyUpdateInput,
    @Args('where') where: UserWhereUniqueInput,
    @GraphQLFields() { fields }: IGraphQLFields<UserSelect>,
  ): Promise<User> {
    return this.agencyService.update(data, where, fields);
  }

  @Mutation(() => EntityConnection)
  public async inviteAgent(
    @Args('data') data: AgencyCreateInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<EntityConnectionSelect>,
  ): Promise<EntityConnection> {
    return this.agencyService.inviteAgent(data, fields, user);
  }
}
