import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { EntityWhereUniqueInput } from 'src/api/entities/dto';
import { Entity, EntitySelect } from 'src/api/entities/models';
import { AuthUser } from 'src/shared/auth/models';
import { GraphQLFields, IGraphQLFields } from 'src/shared/decorators';
import { PropertyOwnerCreateInput, PropertyOwnerUpdateInput } from './dto';
import { PropertyOwnerService } from './property-owner.service';

@Resolver(() => Entity)
export class PropertyOwnerResolver {
  constructor(private propertyOwnerService: PropertyOwnerService) {}

  @Mutation(() => Entity)
  public async createPropertyOwner(
    @Args('data') data: PropertyOwnerCreateInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<EntitySelect>,
  ): Promise<Entity> {
    return this.propertyOwnerService.create(data, fields, user);
  }

  @Mutation(() => Entity)
  public async updatePropertyOwner(
    @Args('data') data: PropertyOwnerUpdateInput,
    @Args('where') where: EntityWhereUniqueInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<EntitySelect>,
  ): Promise<Entity> {
    return this.propertyOwnerService.update(data, where, fields, user);
  }
}
