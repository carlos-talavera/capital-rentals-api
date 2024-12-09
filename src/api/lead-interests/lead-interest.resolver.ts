import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { AuthUser } from 'src/shared/auth/models';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
} from 'src/shared/decorators';
import {
  LeadInterestCreateInput,
  LeadInterestsArgs,
  LeadInterestUpdateInput,
  LeadInterestWhereUniqueInput,
} from './dto';
import { LeadInterestService } from './lead-interest.service';
import { LeadInterest, LeadInterestSelect } from './models';

@Resolver(() => LeadInterest)
export class LeadInterestResolver {
  constructor(private readonly leadInterestService: LeadInterestService) {}

  @Query(() => [LeadInterest])
  public async leadInterests(
    @GraphQLWhere() @Args() args: LeadInterestsArgs,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<LeadInterestSelect>,
  ): Promise<LeadInterest[]> {
    return this.leadInterestService.findAll(args, fields, user);
  }

  @Mutation(() => LeadInterest)
  public async createLeadInterest(
    @Args('data') data: LeadInterestCreateInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<LeadInterestSelect>,
  ): Promise<LeadInterest> {
    return this.leadInterestService.create(data, fields, user);
  }

  @Mutation(() => LeadInterest)
  public async updateLeadInterest(
    @Args('data') data: LeadInterestUpdateInput,
    @Args('where') where: LeadInterestWhereUniqueInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<LeadInterestSelect>,
  ): Promise<LeadInterest> {
    return this.leadInterestService.update(data, where, fields, user);
  }
}
