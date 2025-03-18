import {
  LeadArgs,
  LeadCreateInput,
  LeadsArgs,
  LeadUpdateInput,
  LeadWhereUniqueInput,
} from '@/api/leads/dto';
import { LeadService } from '@/api/leads/lead.service';
import { Lead, LeadSelect } from '@/api/leads/models';
import { AuthGuard } from '@/shared/auth/auth.guard';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
  Session,
} from '@/shared/decorators';
import { SessionWithMetadata } from '@/shared/types';
import { NotFoundException, UseGuards } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';

@Resolver(() => Lead)
export class LeadResolver {
  constructor(private readonly leadService: LeadService) {}

  @UseGuards(AuthGuard)
  @Query(() => Lead)
  public async lead(
    @Args() args: LeadArgs,
    @GraphQLFields() { fields }: IGraphQLFields<LeadSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Lead> {
    const response = await this.leadService.findOne(
      args,
      fields,
      session.metadata,
    );

    if (!response) {
      throw new NotFoundException();
    }

    return response;
  }

  @UseGuards(AuthGuard)
  @Query(() => [Lead])
  public async leads(
    @GraphQLWhere() @Args() args: LeadsArgs,
    @GraphQLFields() { fields }: IGraphQLFields<LeadSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Lead[]> {
    return this.leadService.findAll(args, fields, session.metadata);
  }

  @UseGuards(AuthGuard)
  @Mutation(() => Lead)
  public async createLead(
    @Args('data') data: LeadCreateInput,
    @GraphQLFields() { fields }: IGraphQLFields<LeadSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Lead> {
    return this.leadService.create(data, fields, session.metadata);
  }

  @UseGuards(AuthGuard)
  @Mutation(() => Lead)
  public async updateLead(
    @Args('data') data: LeadUpdateInput,
    @Args('where') where: LeadWhereUniqueInput,
    @GraphQLFields() { fields }: IGraphQLFields<LeadSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Lead> {
    return this.leadService.update(data, where, fields, session.metadata);
  }

  @UseGuards(AuthGuard)
  @Mutation(() => Lead)
  public async deleteLead(
    @Args('where') where: LeadWhereUniqueInput,
    @GraphQLFields() { fields }: IGraphQLFields<LeadSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Lead> {
    return this.leadService.delete(where, fields, session.metadata);
  }
}
