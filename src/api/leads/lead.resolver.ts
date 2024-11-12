import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { Entity, EntitySelect } from 'src/api/entities/models';
import { GraphQLFields, IGraphQLFields } from 'src/shared/decorators';
import { LeadCreateInput } from './dto';
import { LeadService } from './lead.service';

@Resolver(() => Entity)
export class LeadResolver {
  constructor(private leadService: LeadService) {}

  @Mutation(() => Entity)
  public async createLead(
    @Args('data') data: LeadCreateInput,
    @GraphQLFields() { fields }: IGraphQLFields<EntitySelect>,
  ): Promise<Entity> {
    return this.leadService.create(data, fields);
  }
}
