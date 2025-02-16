import {
  LeadInterestCreateInput,
  LeadInterestsArgs,
  LeadInterestUpdateInput,
  LeadInterestWhereUniqueInput,
} from '@/api/lead-interests/dto';
import { LeadInterestService } from '@/api/lead-interests/lead-interest.service';
import { LeadInterest, LeadInterestSelect } from '@/api/lead-interests/models';
import { AuthUser } from '@/shared/auth/models';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
} from '@/shared/decorators';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';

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

  @Mutation(() => LeadInterest)
  public async deleteLeadInterest(
    @Args('where') where: LeadInterestWhereUniqueInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<LeadInterestSelect>,
  ): Promise<LeadInterest> {
    return this.leadInterestService.delete(where, fields, user);
  }
}
