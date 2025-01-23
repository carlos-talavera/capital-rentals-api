import {
  LeadArgs,
  LeadCreateInput,
  LeadsArgs,
  LeadUpdateInput,
  LeadWhereUniqueInput,
} from '@/api/leads/dto';
import { LeadService } from '@/api/leads/lead.service';
import { Lead, LeadSelect } from '@/api/leads/models';
import { AuthUser } from '@/shared/auth/models';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
} from '@/shared/decorators';
import { NotFoundException } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';

@Resolver(() => Lead)
export class LeadResolver {
  constructor(private readonly leadService: LeadService) {}

  @Query(() => Lead)
  public async lead(
    @Args() args: LeadArgs,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<LeadSelect>,
  ): Promise<Lead> {
    const response = await this.leadService.findOne(args, fields, user);

    if (!response) {
      throw new NotFoundException();
    }

    return response;
  }

  @Query(() => [Lead])
  public async leads(
    @GraphQLWhere() @Args() args: LeadsArgs,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<LeadSelect>,
  ): Promise<Lead[]> {
    return this.leadService.findAll(args, fields, user);
  }

  @Mutation(() => Lead)
  public async createLead(
    @Args('data') data: LeadCreateInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<LeadSelect>,
  ): Promise<Lead> {
    return this.leadService.create(data, fields, user);
  }

  @Mutation(() => Lead)
  public async updateLead(
    @Args('data') data: LeadUpdateInput,
    @Args('where') where: LeadWhereUniqueInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<LeadSelect>,
  ): Promise<Lead> {
    return this.leadService.update(data, where, fields, user);
  }

  @Mutation(() => Lead)
  public async deleteLead(
    @Args('where') where: LeadWhereUniqueInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<LeadSelect>,
  ): Promise<Lead> {
    return this.leadService.delete(where, fields, user);
  }
}
