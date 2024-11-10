import { Args, Query, Resolver } from '@nestjs/graphql';
import { GraphQLFields, IGraphQLFields } from 'src/shared/decorators';
import { LeadInterestsArgs } from './dto';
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
}
