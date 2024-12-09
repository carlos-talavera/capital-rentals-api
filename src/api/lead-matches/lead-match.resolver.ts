import { Args, Query, Resolver } from '@nestjs/graphql';
import { AuthUser } from 'src/shared/auth/models';
import { GraphQLFields, IGraphQLFields } from 'src/shared/decorators';
import { LeadMatchesArgs } from './dto';
import { LeadMatchService } from './lead-match.service';
import { LeadMatch, LeadMatchSelect } from './models';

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
