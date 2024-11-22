import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { EntityWhereUniqueInput } from 'src/api/entities/dto';
import { Entity, EntitySelect } from 'src/api/entities/models';
import { AuthUser } from 'src/shared/auth/models';
import { GraphQLFields, IGraphQLFields } from 'src/shared/decorators';
import { LeadCreateInput, LeadUpdateInput } from './dto';
import { LeadService } from './lead.service';

@Resolver(() => Entity)
export class LeadResolver {
  constructor(private leadService: LeadService) {}

  @Mutation(() => Entity)
  public async createLead(
    @Args('data') data: LeadCreateInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<EntitySelect>,
  ): Promise<Entity> {
    return this.leadService.create(data, fields, user);
  }

  // TODO: add validation to check if the user is allowed to update the lead
  @Mutation(() => Entity)
  public async updateLead(
    @Args('data') data: LeadUpdateInput,
    @Args('where') where: EntityWhereUniqueInput,
    @GraphQLFields() { fields }: IGraphQLFields<EntitySelect>,
  ): Promise<Entity> {
    return this.leadService.update(data, where, fields);
  }
}
