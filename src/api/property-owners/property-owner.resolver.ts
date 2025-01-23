import {
  PropertyOwnerArgs,
  PropertyOwnerCreateInput,
  PropertyOwnersArgs,
  PropertyOwnerUpdateInput,
  PropertyOwnerWhereUniqueInput,
} from '@/api/property-owners/dto';
import {
  PropertyOwner,
  PropertyOwnerSelect,
} from '@/api/property-owners/models';
import { PropertyOwnerService } from '@/api/property-owners/property-owner.service';
import { AuthUser } from '@/shared/auth/models';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
} from '@/shared/decorators';
import { NotFoundException } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';

@Resolver(() => PropertyOwner)
export class PropertyOwnerResolver {
  constructor(private readonly propertyOwnerService: PropertyOwnerService) {}

  @Query(() => PropertyOwner)
  public async propertyOwner(
    @Args() args: PropertyOwnerArgs,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<PropertyOwnerSelect>,
  ): Promise<PropertyOwner> {
    const response = await this.propertyOwnerService.findOne(
      args,
      fields,
      user,
    );

    if (!response) {
      throw new NotFoundException();
    }

    return response;
  }

  @Query(() => [PropertyOwner])
  public async propertyOwners(
    @GraphQLWhere() @Args() args: PropertyOwnersArgs,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<PropertyOwnerSelect>,
  ): Promise<PropertyOwner[]> {
    return this.propertyOwnerService.findAll(args, fields, user);
  }

  @Mutation(() => PropertyOwner)
  public async createPropertyOwner(
    @Args('data') data: PropertyOwnerCreateInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<PropertyOwnerSelect>,
  ): Promise<PropertyOwner> {
    return this.propertyOwnerService.create(data, fields, user);
  }

  @Mutation(() => PropertyOwner)
  public async updatePropertyOwner(
    @Args('data') data: PropertyOwnerUpdateInput,
    @Args('where') where: PropertyOwnerWhereUniqueInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<PropertyOwnerSelect>,
  ): Promise<PropertyOwner> {
    return this.propertyOwnerService.update(data, where, fields, user);
  }

  @Mutation(() => PropertyOwner)
  public async deletePropertyOwner(
    @Args('where') where: PropertyOwnerWhereUniqueInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<PropertyOwnerSelect>,
  ): Promise<PropertyOwner> {
    return this.propertyOwnerService.delete(where, fields, user);
  }
}
