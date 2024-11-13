import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { GraphQLFields, IGraphQLFields } from 'src/shared/decorators';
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
  constructor(private leadInterestService: LeadInterestService) {}

  @Query(() => [LeadInterest])
  async leadInterests(
    @Args() args: LeadInterestsArgs,
    @GraphQLFields() { fields }: IGraphQLFields<LeadInterestSelect>,
  ): Promise<LeadInterest[]> {
    return this.leadInterestService.findAll(args, fields);
  }

  @Mutation(() => LeadInterest)
  public async createLeadInterest(
    @Args('data') data: LeadInterestCreateInput,
    @GraphQLFields() { fields }: IGraphQLFields<LeadInterestSelect>,
  ): Promise<LeadInterest> {
    return this.leadInterestService.create(data, fields);
  }

  @Mutation(() => LeadInterest)
  public async updateLeadInterest(
    @Args('data') data: LeadInterestUpdateInput,
    @Args('where') where: LeadInterestWhereUniqueInput,
    @GraphQLFields() { fields }: IGraphQLFields<LeadInterestSelect>,
  ): Promise<LeadInterest> {
    return this.leadInterestService.update(data, where, fields);
  }
}
