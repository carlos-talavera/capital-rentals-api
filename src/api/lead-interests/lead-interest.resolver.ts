import {
  LeadInterestCreateInput,
  LeadInterestsArgs,
  LeadInterestUpdateInput,
  LeadInterestWhereUniqueInput,
} from '@/api/lead-interests/dto';
import { LeadInterestService } from '@/api/lead-interests/lead-interest.service';
import { LeadInterest, LeadInterestSelect } from '@/api/lead-interests/models';
import { AuthGuard } from '@/shared/auth/auth.guard';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
  Session,
} from '@/shared/decorators';
import { SessionWithMetadata } from '@/shared/types';
import { UseGuards } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';

@Resolver(() => LeadInterest)
export class LeadInterestResolver {
  constructor(private readonly leadInterestService: LeadInterestService) {}

  @UseGuards(AuthGuard)
  @Query(() => [LeadInterest])
  public async leadInterests(
    @GraphQLWhere() @Args() args: LeadInterestsArgs,
    @GraphQLFields() { fields }: IGraphQLFields<LeadInterestSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<LeadInterest[]> {
    return this.leadInterestService.findAll(args, fields, session.metadata);
  }

  @UseGuards(AuthGuard)
  @Mutation(() => LeadInterest)
  public async createLeadInterest(
    @Args('data') data: LeadInterestCreateInput,
    @GraphQLFields() { fields }: IGraphQLFields<LeadInterestSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<LeadInterest> {
    return this.leadInterestService.create(data, fields, session.metadata);
  }

  @Mutation(() => LeadInterest)
  public async publicCreateLeadInterest(
    @Args('data') data: LeadInterestCreateInput,
    @GraphQLFields() { fields }: IGraphQLFields<LeadInterestSelect>,
  ): Promise<LeadInterest> {
    return this.leadInterestService.create(data, fields, null);
  }

  @UseGuards(AuthGuard)
  @Mutation(() => LeadInterest)
  public async updateLeadInterest(
    @Args('data') data: LeadInterestUpdateInput,
    @Args('where') where: LeadInterestWhereUniqueInput,
    @GraphQLFields() { fields }: IGraphQLFields<LeadInterestSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<LeadInterest> {
    return this.leadInterestService.update(
      data,
      where,
      fields,
      session.metadata,
    );
  }
}
