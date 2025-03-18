import { LeadMatchesArgs } from '@/api/lead-matches/dto';
import { LeadMatchService } from '@/api/lead-matches/lead-match.service';
import { LeadMatch, LeadMatchSelect } from '@/api/lead-matches/models';
import { AuthGuard } from '@/shared/auth/auth.guard';
import { GraphQLFields, IGraphQLFields, Session } from '@/shared/decorators';
import { SessionWithMetadata } from '@/shared/types';
import { UseGuards } from '@nestjs/common';
import { Args, Query, Resolver } from '@nestjs/graphql';

@Resolver(() => LeadMatch)
export class LeadMatchResolver {
  constructor(private readonly leadMatchService: LeadMatchService) {}

  @UseGuards(AuthGuard)
  @Query(() => [LeadMatch])
  public async leadMatches(
    @Args() args: LeadMatchesArgs,
    @GraphQLFields() { fields }: IGraphQLFields<LeadMatchSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<LeadMatch[]> {
    return this.leadMatchService.findAll(args, fields, session.metadata);
  }
}
