import { LeadMatchesArgs } from '@/api/lead-matches/dto';
import { LeadMatchService } from '@/api/lead-matches/lead-match.service';
import { LeadMatch, LeadMatchSelect } from '@/api/lead-matches/models';
import { AuthUser } from '@/shared/auth/models';
import { GraphQLFields, IGraphQLFields } from '@/shared/decorators';
import { Args, Query, Resolver } from '@nestjs/graphql';

@Resolver(() => LeadMatch)
export class LeadMatchResolver {
  constructor(private readonly leadMatchService: LeadMatchService) {}

  @Query(() => [LeadMatch])
  public async generateLeadMatches(
    @Args() args: LeadMatchesArgs,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<LeadMatchSelect>,
  ): Promise<LeadMatch[]> {
    return this.leadMatchService.generateLeadMatches(args, fields, user);
  }
}
