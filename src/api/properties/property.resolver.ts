import {
  PropertiesArgs,
  PropertyArgs,
  PropertyCompleteDataInput,
  PropertyCreateInput,
  PropertyUpdateInput,
  PropertyWhereUniqueInput,
} from '@/api/properties/dto';
import { Property, PropertySelect } from '@/api/properties/models';
import { PropertyService } from '@/api/properties/property.service';
import { AuthUser } from '@/shared/auth/models';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
} from '@/shared/decorators';
import { NotFoundException } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';

@Resolver(() => Property)
export class PropertyResolver {
  constructor(private readonly propertyService: PropertyService) {}

  @Query(() => Property)
  public async property(
    @Args() args: PropertyArgs,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<PropertySelect>,
  ): Promise<Property> {
    const response = await this.propertyService.findOne(args, fields, user);

    if (!response) {
      throw new NotFoundException();
    }

    return response;
  }

  @Query(() => [Property])
  public async properties(
    @GraphQLWhere() @Args() args: PropertiesArgs,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<PropertySelect>,
  ): Promise<Property[]> {
    return this.propertyService.findAll(args, fields, user);
  }

  @Mutation(() => Property)
  public async createProperty(
    @Args('data') args: PropertyCreateInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<PropertySelect>,
  ): Promise<Property> {
    return this.propertyService.create(args, fields, user);
  }

  @Mutation(() => Property)
  public async completePropertyData(
    @Args('data') args: PropertyCompleteDataInput,
    @Args('where') where: PropertyWhereUniqueInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<PropertySelect>,
  ): Promise<Property> {
    return this.propertyService.completeData(args, where, fields, user);
  }

  @Mutation(() => Property)
  public async updateProperty(
    @Args('data') args: PropertyUpdateInput,
    @Args('where') where: PropertyWhereUniqueInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<PropertySelect>,
  ): Promise<Property> {
    return this.propertyService.update(args, where, fields, user);
  }

  @Mutation(() => Property)
  public async deleteProperty(
    @Args('where') where: PropertyWhereUniqueInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<PropertySelect>,
  ): Promise<Property> {
    return this.propertyService.delete(where, fields, user);
  }
}
