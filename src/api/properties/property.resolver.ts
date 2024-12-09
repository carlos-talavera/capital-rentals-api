import { NotFoundException } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { AuthUser } from 'src/shared/auth/models';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
} from 'src/shared/decorators';
import {
  PropertiesArgs,
  PropertyArgs,
  PropertyCreateInput,
  PropertyUpdateInput,
  PropertyWhereUniqueInput,
} from './dto';
import { Property, PropertySelect } from './models';
import { PropertyService } from './property.service';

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
  public async updateProperty(
    @Args('data') args: PropertyUpdateInput,
    @Args('where') where: PropertyWhereUniqueInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<PropertySelect>,
  ): Promise<Property> {
    return this.propertyService.update(args, where, fields, user);
  }
}
